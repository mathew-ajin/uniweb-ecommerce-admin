import React from 'react';
import type { ProductFormState } from '@/types';
import { TRUST_BADGE_OPTIONS } from '@/types';
import { Star, Heart, Share2, ShoppingCart, Zap, Truck, RotateCcw, Shield, CheckCircle, ChevronRight, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const TRUST_ICONS: Record<string, React.ElementType> = {
  free_delivery: Truck,
  easy_returns: RotateCcw,
  secure_payment: Shield,
  authentic: CheckCircle,
};

interface ProductPreviewProps {
  form: ProductFormState;
  categoryName: string;
  subcategoryName: string;
  productTypeName: string;
  onClose: () => void;
}

export default function ProductPreview({ form, categoryName, subcategoryName, productTypeName, onClose }: ProductPreviewProps) {
  const { basic, variants, details, specifications, careInstructions, trustBadges, reviews } = form;

  // Derive unique colors and sizes from variants
  const uniqueColors = React.useMemo(() => {
    const map = new Map<string, { name: string; hex: string }>();
    variants.forEach(v => {
      if (v.color_name && !map.has(v.color_name)) {
        map.set(v.color_name, { name: v.color_name, hex: v.color_hex });
      }
    });
    return Array.from(map.values());
  }, [variants]);

  const uniqueSizes = React.useMemo(() => {
    const set = new Set<string>();
    variants.forEach(v => { if (v.size) set.add(v.size); });
    return Array.from(set);
  }, [variants]);

  const [selectedColor, setSelectedColor] = React.useState(uniqueColors[0]?.name || '');
  const [selectedSize, setSelectedSize] = React.useState(uniqueSizes[0] || '');
  const [qty, setQty] = React.useState(1);

  // Get variant images for selected color
  const variantImages = React.useMemo(() => {
    return variants
      .filter(v => v.image_url && (!selectedColor || v.color_name === selectedColor))
      .map(v => ({ url: v.image_url, alt: `${v.color_name} ${v.size}` }));
  }, [variants, selectedColor]);

  // Fallback to all variant images if none match selected color
  const allImages = React.useMemo(() => {
    if (variantImages.length > 0) return variantImages;
    return variants.filter(v => v.image_url).map(v => ({ url: v.image_url, alt: `${v.color_name} ${v.size}` }));
  }, [variantImages, variants]);

  const [selectedImageIdx, setSelectedImageIdx] = React.useState(0);

  // Reset image index when color changes
  React.useEffect(() => { setSelectedImageIdx(0); }, [selectedColor]);

  // Get active variant for pricing
  const activeVariant = variants.find(v =>
    (!selectedColor || v.color_name === selectedColor) &&
    (!selectedSize || v.size === selectedSize)
  ) || variants[0];

  const displayPrice = activeVariant?.price_kwd || basic.base_price_kwd || 0;
  const comparePrice = activeVariant?.compare_price_kwd || basic.compare_price_kwd || 0;
  const discountPct = comparePrice && displayPrice
    ? Math.round(((comparePrice - displayPrice) / comparePrice) * 100)
    : 0;

  const totalStock = activeVariant?.stock ?? variants.reduce((s, v) => s + v.stock, 0);

  const hasColors = uniqueColors.length > 0;
  const hasSizes = uniqueSizes.length > 0;
  const hasRating = (basic.rating || 0) > 0;
  const hasReviewCount = (basic.review_count || 0) > 0;

  const filledSpecs = specifications.filter(s => s.label && s.value);
  const filledCare = careInstructions.filter(c => c.trim());
  const activeBadges = TRUST_BADGE_OPTIONS.filter(b => trustBadges.includes(b.key));

  return (
    <div className="rounded-lg border border-border bg-card shadow-lg overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-6 py-3">
        <h2 className="font-display text-sm font-semibold">Storefront Preview</h2>
        <button onClick={onClose} className="text-xs font-medium text-primary hover:underline">Close Preview</button>
      </div>

      <div className="p-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
          <span>Home</span>
          <ChevronRight className="h-3 w-3" />
          <span>{categoryName}</span>
          <ChevronRight className="h-3 w-3" />
          <span>{subcategoryName}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{basic.name || 'Product'}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Gallery - from variant images */}
          <div className="space-y-3">
            <div className="aspect-square rounded-lg border border-border bg-muted overflow-hidden">
              {allImages.length > 0 ? (
                <img src={allImages[selectedImageIdx]?.url} alt={allImages[selectedImageIdx]?.alt} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-muted-foreground text-sm gap-2">
                  <ImageIcon className="h-8 w-8" />
                  <span>No variant images uploaded</span>
                </div>
              )}
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIdx(i)}
                    className={`h-16 w-16 shrink-0 rounded-md border overflow-hidden ${i === selectedImageIdx ? 'border-primary ring-1 ring-primary' : 'border-border'}`}
                  >
                    <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            {basic.brand && <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{basic.brand}</p>}
            <h1 className="font-display text-2xl font-bold text-foreground">{basic.name || 'Product Name'}</h1>

            {(hasRating || hasReviewCount) && (
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`h-4 w-4 ${s <= (basic.rating || 0) ? 'fill-warning text-warning' : 'text-muted-foreground'}`} />
                  ))}
                </div>
                {hasReviewCount && <span className="text-sm text-muted-foreground">({basic.review_count} reviews)</span>}
              </div>
            )}

            {/* Price from active variant */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-foreground">{displayPrice} KWD</span>
              {comparePrice > 0 && comparePrice > displayPrice && (
                <span className="text-lg text-muted-foreground line-through">{comparePrice} KWD</span>
              )}
              {discountPct > 0 && (
                <span className="rounded bg-primary/10 px-2 py-0.5 text-sm font-semibold text-primary">{discountPct}% OFF</span>
              )}
            </div>

            {/* Stock indicator */}
            {totalStock > 0 && totalStock <= 5 && (
              <p className="text-xs font-medium text-warning">Only {totalStock} left in stock</p>
            )}

            {basic.short_description && <p className="text-sm text-muted-foreground leading-relaxed">{basic.short_description}</p>}

            {/* Colors from variants */}
            {hasColors && (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Color: {selectedColor}</p>
                <div className="flex gap-2">
                  {uniqueColors.map(c => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`h-8 w-8 rounded-full border-2 ${selectedColor === c.name ? 'border-primary ring-2 ring-primary/30' : 'border-border'}`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes from variants */}
            {hasSizes && (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {uniqueSizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${selectedSize === s ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground hover:border-primary'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="text-sm font-medium text-foreground mb-2">Quantity</p>
              <div className="flex items-center border border-border rounded-md w-fit">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-foreground hover:bg-muted">-</button>
                <span className="px-4 py-2 text-sm font-medium border-x border-border">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-foreground hover:bg-muted">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 gap-2"><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
              <Button variant="outline" className="flex-1 gap-2"><Zap className="h-4 w-4" /> Buy Now</Button>
              <Button variant="outline" size="icon"><Heart className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
            </div>

            {/* Trust badges */}
            {activeBadges.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-4">
                {activeBadges.map(badge => {
                  const Icon = TRUST_ICONS[badge.key] || CheckCircle;
                  return (
                    <div key={badge.key} className="flex items-start gap-2 rounded-md border border-border p-2.5">
                      <Icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">{badge.label}</p>
                        <p className="text-[10px] text-muted-foreground">{badge.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Accordion details */}
        <div className="mt-8">
          <Accordion type="single" collapsible className="w-full">
            {details.description && (
              <AccordionItem value="desc">
                <AccordionTrigger className="text-sm font-medium">Description</AccordionTrigger>
                <AccordionContent><p className="text-sm text-muted-foreground whitespace-pre-wrap">{details.description}</p></AccordionContent>
              </AccordionItem>
            )}
            {filledSpecs.length > 0 && (
              <AccordionItem value="specs">
                <AccordionTrigger className="text-sm font-medium">Specifications</AccordionTrigger>
                <AccordionContent>
                  <div className="divide-y divide-border">
                    {filledSpecs.map(spec => (
                      <div key={spec.id} className="flex justify-between py-2.5">
                        <span className="text-sm font-medium text-foreground">{spec.label}</span>
                        <span className="text-sm text-muted-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )}
            {details.shipping_returns && (
              <AccordionItem value="shipping">
                <AccordionTrigger className="text-sm font-medium">Shipping & Returns</AccordionTrigger>
                <AccordionContent><p className="text-sm text-muted-foreground whitespace-pre-wrap">{details.shipping_returns}</p></AccordionContent>
              </AccordionItem>
            )}
            {filledCare.length > 0 && (
              <AccordionItem value="care">
                <AccordionTrigger className="text-sm font-medium">Care Instructions</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1.5">
                    {filledCare.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )}
          </Accordion>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <div className="mt-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Customer Reviews</h3>
            <div className="space-y-4">
              {reviews.map(r => (
                <div key={r.id} className="rounded-md border border-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className={`h-3.5 w-3.5 ${s <= r.rating ? 'fill-warning text-warning' : 'text-muted-foreground'}`} />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-foreground">{r.author}</span>
                    {r.verified_purchase && <span className="text-[10px] bg-success/10 text-success px-1.5 py-0.5 rounded font-medium">Verified</span>}
                    <span className="text-xs text-muted-foreground ml-auto">{r.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
