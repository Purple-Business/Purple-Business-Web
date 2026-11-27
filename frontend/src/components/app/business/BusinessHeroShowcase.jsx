import React from "react";
import { cn } from "@/lib/utils";

/**
 * Screen 01 — Purple Business Storefront Showcase.
 * Reusable brand header and 3D storefront diorama hero banner.
 */
export default function BusinessHeroShowcase({
    brandLogoSrc = `${process.env.PUBLIC_URL}/assets/brand/logo-dark.png`,
    brandLogoAlt = "Purple Business",
    businessLogoSrc = `${process.env.PUBLIC_URL}/assets/app/business/showcase/kairo-sushi-logo.svg`,
    businessName = "Kairo Sushi",
    storefrontImageSrc = `${process.env.PUBLIC_URL}/assets/app/business/showcase/kairo-sushi-storefront.svg`,
    storefrontAlt = "Kairo Sushi 3D storefront showcase",
    className = "",
}) {
    return (
        <section
            data-testid="business-hero-showcase"
            aria-label={`${businessName} storefront showcase`}
            className={cn("w-full bg-white text-ink", className)}
        >
            <div className="mx-auto w-full max-w-[1440px] px-4 pt-5 pb-8 sm:px-6 sm:pt-7 sm:pb-10 md:px-10 md:pt-8 md:pb-12 lg:px-12 xl:px-16">
                {/* Brand Header */}
                <div
                    data-testid="business-hero-header"
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-7 md:gap-9 lg:gap-11"
                >
                    <img
                        src={brandLogoSrc}
                        alt={brandLogoAlt}
                        width={211}
                        height={71}
                        data-testid="business-hero-purple-logo"
                        className="h-9 w-auto justify-self-end object-contain select-none sm:h-12 md:h-16 lg:h-[74px] xl:h-[80px]"
                    />

                    <div
                        data-testid="business-hero-divider"
                        aria-hidden="true"
                        className="h-10 w-px bg-[#E2E2E2] sm:h-14 md:h-[74px] lg:h-[84px] xl:h-[92px]"
                    />

                    <img
                        src={businessLogoSrc}
                        alt={businessName}
                        width={95}
                        height={40}
                        data-testid="business-hero-merchant-logo"
                        className="h-8 w-auto justify-self-start object-contain select-none sm:h-[42px] md:h-[58px] lg:h-[66px] xl:h-[72px]"
                    />
                </div>

                {/* 3D Storefront Showcase */}
                <div className="mt-6 flex w-full justify-center sm:mt-8 md:mt-10 lg:mt-12">
                    <img
                        src={storefrontImageSrc}
                        alt={storefrontAlt}
                        width={363}
                        height={259}
                        data-testid="business-hero-storefront"
                        className="h-auto w-full max-w-[1040px] object-contain select-none md:max-h-[66vh]"
                    />
                </div>
            </div>
        </section>
    );
}
