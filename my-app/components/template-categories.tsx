"use client"

import Link from "next/link"
import Image from "next/image"

interface TemplateItem {
  id: number
  title: string
  image: string
}

interface CategoryBoxProps {
  title: string
  templates: TemplateItem[]
  linkHref: string
  linkText: string
}

function CategoryBox({ title, templates, linkHref, linkText }: CategoryBoxProps) {
  return (
    <div className="bg-gray-900 rounded-lg p-5 shadow-lg border border-gray-800 flex flex-col h-full">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="grid grid-cols-2 gap-3 flex-1">
        {templates.map((template) => (
          <Link key={template.id} href={linkHref} className="group">
            <div className="relative aspect-square rounded-md overflow-hidden bg-gray-800">
              <Image
                src={template.image}
                alt={template.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1 truncate">{template.title}</p>
          </Link>
        ))}
      </div>
      <Link 
        href={linkHref} 
        className="text-purple-400 hover:text-purple-300 hover:underline text-sm font-medium mt-4 inline-block"
      >
        {linkText}
      </Link>
    </div>
  )
}

export default function TemplateCategories() {
  const categories = [
    {
      title: "3D Templates",
      linkHref: "/3d-template",
      linkText: "See more templates",
      templates: [
        { id: 1, title: "3D Portfolio", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80" },
        { id: 2, title: "3D Product Showcase", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80" },
        { id: 3, title: "3D Landing Page", image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&q=80" },
        { id: 4, title: "3D Business Site", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&q=80" },
      ],
    },
    {
      title: "2D Templates",
      linkHref: "/2d-template",
      linkText: "See more templates",
      templates: [
        { id: 1, title: "Modern Portfolio", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
        { id: 2, title: "Business Landing", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80" },
        { id: 3, title: "Creative Agency", image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400&q=80" },
        { id: 4, title: "Blog Template", image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&q=80" },
      ],
    },
    {
      title: "App Templates",
      linkHref: "/app-template",
      linkText: "See more templates",
      templates: [
        { id: 1, title: "Dashboard UI", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" },
        { id: 2, title: "Mobile App Landing", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80" },
        { id: 3, title: "SaaS Template", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80" },
        { id: 4, title: "Admin Panel", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80" },
      ],
    },
  ]

  return (
    <div className="w-full py-8 px-4 md:px-8 lg:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryBox
              key={category.title}
              title={category.title}
              templates={category.templates}
              linkHref={category.linkHref}
              linkText={category.linkText}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
