# Dynamic Blog System

This is a dynamic, reusable blog component system that allows you to create blog posts by defining content in a data structure instead of hardcoding JSX.

## Features

- **Ultra-reusable components**: All blog elements are componentized and reusable
- **Data-driven content**: Blog content is defined in a TypeScript data structure
- **Type-safe**: Full TypeScript support with interfaces for all data structures
- **Easy to maintain**: Update blog content by modifying the data file, not JSX

## Structure

```
src/
├── components/          # Reusable UI components
│   ├── BlogHero.tsx    # Hero section with banner, title, and author
│   ├── ContentRenderer.tsx  # Dynamic content block renderer
│   ├── FeatureList.tsx # Feature item component
│   ├── Footer.tsx      # Page footer
│   ├── Navbar.tsx      # Navigation bar
│   ├── ProTip.tsx      # ProTip callout component
│   ├── ProTipBig.tsx   # Large ProTip component
│   ├── Step.tsx        # Step/section container
│   └── index.ts        # Component exports
├── data/
│   └── blogContent.ts  # Blog content data
├── pages/
│   └── Blog.tsx        # Main blog page
└── types/
    └── blog.ts         # TypeScript interfaces
```

## How to Use

### 1. Define Your Blog Content

Edit `src/data/blogContent.ts` to define your blog content:

```typescript
import { BlogData } from "../types/blog";

export const blogData: BlogData = {
  bannerImage: "/images/blog.png",
  title: "Your Blog Title",
  authorName: "Author Name",
  authorAvatar: "/images/avatar.png",
  steps: [
    {
      number: 1,
      title: "Step Title",
      content: [
        {
          type: "paragraph",
          content: "Your paragraph text here",
        },
        {
          type: "heading",
          content: "Section Heading",
        },
        // ... more content blocks
      ],
    },
  ],
  disclaimer: "Optional disclaimer text",
};
```

### 2. Content Block Types

The system supports multiple content block types:

#### Paragraph
```typescript
{
  type: "paragraph",
  content: '<b class="text-primary">Bold text:</b> Regular text'
}
```

#### Heading
```typescript
{
  type: "heading",
  content: "Heading Text"
}
```

#### Image
```typescript
{
  type: "image",
  src: "/images/image.png",
  alt: "Image description"
}
```

#### Features (List of items with icons)
```typescript
{
  type: "features",
  items: [
    {
      title: "Feature Title",
      description: "Feature description"
    }
  ]
}
```

#### ProTip (Callout box)
```typescript
{
  type: "protip",
  content: '<b class="text-secondary">Pro Tip:</b> Your tip here'
}
```

#### List (Bulleted list)
```typescript
{
  type: "list",
  heading: "Optional heading",
  items: [
    '<b>Item 1:</b> <span class="text-black">Description</span>',
    '<b>Item 2:</b> <span class="text-black">Description</span>'
  ]
}
```

#### Sections (Multi-column layout with images)
```typescript
{
  type: "sections",
  sections: [
    {
      title: "Section Title",
      whatItIs: "Description of what it is",
      howToDoIt: "Instructions on how to do it"
    }
  ],
  images: [
    {
      src: "/images/img1.png",
      alt: "Image 1",
      className: "custom-class"
    }
  ]
}
```

### 3. Render the Blog

The `Blog` component automatically renders all content from the data file:

```typescript
import Blog from "./src/pages/Blog";

// Use in your app
<Blog />
```

## Benefits

1. **Maintainability**: Separate content from presentation
2. **Reusability**: Components can be used across multiple blog posts
3. **Type Safety**: TypeScript ensures data structure integrity
4. **DRY Principle**: No repeated JSX code
5. **Easy Updates**: Change content without touching component code
6. **Scalability**: Easy to add new blog posts by creating new data files

## Adding a New Blog Post

1. Create a new data file in `src/data/` (e.g., `newBlogContent.ts`)
2. Define your content using the `BlogData` interface
3. Import and use it in a Blog component instance

```typescript
import { blogData } from "../data/newBlogContent";

export default function NewBlog() {
  return <Blog data={blogData} />;
}
```

## Customization

- **Styling**: All components use Tailwind CSS classes
- **Add New Content Types**: Extend the `ContentBlock` type in `src/types/blog.ts`
- **Add New Renderers**: Update `ContentRenderer.tsx` to handle new content types
