from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
import os
import re
import logging
from pathlib import Path
from pydantic import BaseModel, BeforeValidator, Field, ConfigDict
from typing import Annotated, List
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

PyObjectId = Annotated[str, BeforeValidator(str)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    id: PyObjectId = Field(default_factory=lambda: str(ObjectId()), alias="_id")

    def to_mongo(self):
        return self.model_dump(exclude={"id"})

    @classmethod
    def from_mongo(cls, doc):
        return cls(**doc)


class Lead(BaseDocument):
    business_name: str
    slug: str
    contact: str
    contact_type: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LeadCreate(BaseModel):
    business_name: str = Field(min_length=2, max_length=80)
    contact: str = Field(min_length=5, max_length=120)


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_RE = re.compile(r"^\+?\d[\d\s\-]{7,15}$")


def slugify(name: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    return re.sub(r"-{2,}", "-", slug)[:60]


@api_router.get("/")
async def root():
    return {"message": "Purple Business API"}


@api_router.post("/leads")
async def create_lead(input: LeadCreate):
    contact = input.contact.strip()
    if EMAIL_RE.match(contact):
        contact_type = "email"
    elif PHONE_RE.match(contact):
        contact_type = "whatsapp"
    else:
        raise HTTPException(status_code=422, detail="Enter a valid email or WhatsApp number")
    slug = slugify(input.business_name)
    if not slug:
        raise HTTPException(status_code=422, detail="Business name needs at least one letter or number")
    lead = Lead(business_name=input.business_name.strip(), slug=slug,
                contact=contact, contact_type=contact_type)
    doc = lead.to_mongo()
    created = doc.pop("created_at")
    await db.leads.update_one(
        {"slug": slug, "contact": contact},
        {"$set": doc, "$setOnInsert": {"created_at": created}},
        upsert=True,
    )
    return {"ok": True, "slug": slug, "preview_url": f"purplebusiness.in/{slug}"}


@api_router.get("/leads", response_model=List[Lead], response_model_by_alias=False)
async def list_leads(key: str = Query(default="")):
    admin_key = os.environ.get("ADMIN_KEY")
    if not admin_key or key != admin_key:
        raise HTTPException(status_code=403, detail="Forbidden")
    docs = await db.leads.find({}).sort("created_at", -1).to_list(500)
    return [Lead.from_mongo(d) for d in docs]


@api_router.get("/leads/count")
async def leads_count():
    return {"count": await db.leads.count_documents({})}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
