import { defineType, defineArrayMember } from 'sanity';

export default defineType({
  name: 'blockContent',
  title: 'Rich Editorial Content',
  type: 'array',
  of: [
    defineArrayMember({
      title: 'Block',
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 2', value: 'h2' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Heading 4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Code', value: 'code' },
          { title: 'Underline', value: 'underline' },
        ],
        annotations: [
          {
            title: 'URL Link',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
                validation: (Rule) =>
                  Rule.uri({
                    scheme: ['http', 'https', 'mailto', 'tel'],
                  }),
              },
              {
                title: 'Open in new tab',
                name: 'blank',
                type: 'boolean',
                initialValue: false,
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Important for accessibility and SEO.',
        },
        {
          name: 'caption',
          type: 'string',
          title: 'Caption',
        },
      ],
    }),
    defineArrayMember({
      name: 'ctaButton',
      title: 'Button',
      type: 'object',
      fields: [
        {
          name: 'label',
          title: 'Button Label',
          type: 'string',
          description: 'e.g. Register Now, Learn More, Book a Quiz',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'url',
          title: 'Button Link / URL',
          type: 'string',
          description: 'Relative path (e.g. /book-a-quiz) or full URL (https://...)',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'openInNewTab',
          title: 'Open in new tab',
          type: 'boolean',
          initialValue: false,
        },
      ],
      preview: {
        select: {
          title: 'label',
          subtitle: 'url',
        },
        prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
          return {
            title: title ? `Button: ${title}` : 'Button',
            subtitle: subtitle || '',
          };
        },
      },
    }),
    defineArrayMember({
      name: 'videoEmbed',
      title: 'Video Embed (YouTube / Instagram)',
      type: 'object',
      fields: [
        {
          name: 'url',
          title: 'YouTube or Instagram Video URL',
          type: 'url',
          description: 'Paste a YouTube (youtube.com / youtu.be) or Instagram (instagram.com/reel / /p) link.',
          validation: (Rule: any) =>
            Rule.required().uri({
              scheme: ['http', 'https'],
            }),
        },
        {
          name: 'caption',
          title: 'Caption (Optional)',
          type: 'string',
        },
      ],
      preview: {
        select: {
          title: 'caption',
          subtitle: 'url',
        },
        prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
          return {
            title: title ? `Video: ${title}` : 'Video Embed',
            subtitle: subtitle || '',
          };
        },
      },
    }),
  ],
});
