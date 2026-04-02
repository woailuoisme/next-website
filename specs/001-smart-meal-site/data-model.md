# Data Model: 智能自动售餐机官网

## MenuItem

- `id`: stable string identifier
- `slug`: route-safe identifier for linking
- `nameZh`: Chinese display name
- `nameEn`: English display name
- `descriptionZh`: Chinese description
- `descriptionEn`: English description
- `categoryId`: owning category
- `price`: display price string or numeric value formatted per locale
- `available`: boolean availability flag
- `featured`: boolean featured flag
- `ingredients`: array of ingredient labels
- `tags`: array of discovery labels such as spicy, vegan, seasonal
- `customizationOptions`: array of available modifications

**Validation rules**
- `id` and `slug` must be unique.
- At least one localized name and description pair must exist.
- `available` items may be shown in primary discovery lists; unavailable items
  must be clearly labeled if still displayed.

## Category

- `id`
- `labelZh`
- `labelEn`
- `order`
- `highlighted`

**Relationships**
- One category has many menu items.

## Recommendation

- `id`
- `titleZh`
- `titleEn`
- `reasonZh`
- `reasonEn`
- `itemIds`
- `context`

**Relationships**
- A recommendation points to one or more menu items.

## FAQEntry

- `id`
- `questionZh`
- `questionEn`
- `answerZh`
- `answerEn`
- `order`
- `topic`

**Validation rules**
- FAQ entries must always include both locale variants.
- The order field determines stable render order on the FAQ page.

## BrandContent

- `id`
- `headlineZh`
- `headlineEn`
- `storyZh`
- `storyEn`
- `highlightsZh`
- `highlightsEn`
- `hours`
- `location`
- `serviceStyle`

**Relationships**
- Brand content is rendered in the homepage/story surfaces and referenced by
  FAQ answers.

## OperatorAction

- `id`
- `type`
- `targetId`
- `changedBy`
- `changedAt`
- `summary`

**State transitions**
- Draft update -> saved update -> reflected in public content.
- Invalid or incomplete updates should be rejected before rendering.

## UserPreference

- `locale`
- `theme`
- `lastVisitedRoute`

**Validation rules**
- `locale` must be `zh` or `en`.
- `theme` must be `light` or `dark`.
- Preference persistence must not block page rendering.

