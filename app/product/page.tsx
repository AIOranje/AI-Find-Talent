import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductHero } from "@/components/product/product-hero"
import { ProductFeatures } from "@/components/product/product-features"
import { ComparisonTable } from "@/components/product/comparison-table"
import { ProductDemo } from "@/components/product/product-demo"
import { CtaBand } from "@/components/cta-band"
import { SalesPopup } from "@/components/sales-popup"

export const metadata = {
  title: "Product - AI FindTalent",
  description:
    "From job spec to shortlist — step by step. Discover how AI FindTalent transforms your recruitment process.",
}

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProductHero />
        <ProductFeatures />
        <ComparisonTable />
        <ProductDemo />
        <CtaBand />
      </main>
      <Footer />
      <SalesPopup />
    </div>
  )
}
