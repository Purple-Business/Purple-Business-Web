import os
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://purple-reviews-hub.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


def test_leads_count(client):
    r = client.get(f"{API}/leads/count")
    assert r.status_code == 200
    assert isinstance(r.json().get("count"), int)


def test_create_lead_email(client):
    ts = int(time.time())
    payload = {"business_name": f"TEST Biz {ts}", "contact": f"test{ts}@example.com"}
    r = client.post(f"{API}/leads", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["ok"] is True
    assert "slug" in data and data["slug"].startswith("test-biz")
    assert data["preview_url"].startswith("purplebusiness.in/")


def test_create_lead_whatsapp(client):
    ts = int(time.time())
    payload = {"business_name": f"TEST Phone {ts}", "contact": "+919876543210"}
    r = client.post(f"{API}/leads", json=payload)
    assert r.status_code == 200, r.text
    assert r.json()["ok"] is True


def test_create_lead_invalid_contact(client):
    r = client.post(f"{API}/leads", json={"business_name": "Biz", "contact": "notvalid"})
    assert r.status_code == 422


def test_create_lead_short_business_name(client):
    r = client.post(f"{API}/leads", json={"business_name": "A", "contact": "a@b.co"})
    assert r.status_code == 422


def test_leads_list_forbidden(client):
    r = client.get(f"{API}/leads")
    assert r.status_code == 403
