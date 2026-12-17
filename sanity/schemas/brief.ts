import { defineArrayMember, defineField, defineType } from 'sanity'
import { CaseIcon } from '@sanity/icons/Case'
import { ThListIcon } from '@sanity/icons/ThList'
import { StarIcon } from '@sanity/icons/Star'

const order = defineField({ name: 'order', title: 'Order', type: 'number', description: 'Lower numbers come first.' })

const verticalFields = (inline = false) => [
    defineField({ name: 'name', type: 'string', description: 'e.g. Aayera Events & Conferences', validation: (r) => r.required() }),
    defineField({ name: 'short', title: 'Short name', type: 'string', description: 'Shown on the tile, e.g. Events & Conferences' }),
    defineField({
      name: 'slug', title: 'Page URL', type: 'slug', options: { source: inline ? (_doc: any, ctx: any) => ctx.parent?.short || ctx.parent?.name || '' : 'short' },
      description: 'The tile links to /business-verticals/<this>/ when a Page with that URL exists (e.g. events-conferences).',
    }),
    defineField({ name: 'caption', type: 'string', description: 'One line, e.g. "Creating platforms where industries meet."' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'homeText', title: 'Short description (homepage)', type: 'text', rows: 2, description: 'Shown on the homepage card instead of the description. Leave empty to use the description.' }),
    defineField({
      name: 'status', type: 'string', initialValue: 'active', validation: (r) => r.required(),
      options: { list: [{ title: 'Active', value: 'active' }, { title: 'Coming soon', value: 'coming-soon' }], layout: 'radio', direction: 'horizontal' },
      description: 'Coming soon: the tile is shown greyed with a badge and does not link anywhere.',
    }),
    defineField({ name: 'image', type: 'imageWithAlt' }),
    defineField({
      name: 'cta', title: 'Button', type: 'link',
      description: 'The button at the bottom of the card, e.g. Explore → /business-verticals/academy/. If left empty the card shows "Explore" and links to its own page. Coming soon cards show no button.',
    }),
]
const verticalPreview = {
    select: { title: 'name', status: 'status', caption: 'caption', media: 'image' },
    prepare: ({ title, status, caption, media }: any) => ({ title, subtitle: `${status === 'coming-soon' ? 'Coming soon · ' : ''}${caption || ''}`, media }),
}
export const vertical = defineType({
  name: 'vertical',
  title: 'Business vertical',
  type: 'document',
  icon: CaseIcon,
  fields: [...verticalFields(), order],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: verticalPreview,
})
/** A business vertical card stored inside a page (each page keeps its own cards). */
export const verticalItem = defineType({ name: 'verticalItem', title: 'Business vertical', type: 'object', icon: CaseIcon, fields: verticalFields(true), preview: verticalPreview })

const industryFields = () => [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'lead', title: 'One-line intro (Industries page)', type: 'string', description: 'Shown above the topics on the Industries page.' }),
    defineField({ name: 'text', title: 'Topics / description', type: 'text', rows: 3 }),
    defineField({ name: 'homeText', title: 'Short description (homepage)', type: 'text', rows: 2, description: 'Shown on the homepage block instead of the description. Leave empty to use the description.' }),
]
export const industry = defineType({
  name: 'industry',
  title: 'Industry',
  type: 'document',
  icon: ThListIcon,
  fields: [...industryFields(), order],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'text' } },
})
export const industryItem = defineType({ name: 'industryItem', title: 'Industry', type: 'object', icon: ThListIcon, fields: industryFields(), preview: { select: { title: 'name', subtitle: 'text' } } })

const platformFields = (inline = false) => [
    defineField({ name: 'name', type: 'string', description: 'e.g. THE ADAS SHOW', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Anchor', type: 'slug', options: { source: inline ? (_doc: any, ctx: any) => ctx.parent?.name || '' : 'name' }, description: 'Used for links like /past-events/#adas' }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'topics', title: 'Focus areas (Our Platforms page)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'homeTopics', title: 'Tags (homepage)', type: 'array', of: [{ type: 'string' }], description: 'Short tags shown on the homepage card. Leave empty to use the focus areas.' }),
    defineField({ name: 'summary', type: 'text', rows: 4 }),
    defineField({ name: 'image', type: 'imageWithAlt' }),
    defineField({ name: 'website', type: 'url' }),
    defineField({
      name: 'cta', title: 'Button on the homepage card', type: 'link',
      description: 'e.g. Platform details → /past-events/#adas. If left empty it links to this platform on the Our Platforms page.',
    }),
    defineField({
      name: 'editions', type: 'array', description: 'Newest first. Only publish dates and venues once confirmed.',
      of: [defineArrayMember({
        type: 'object', name: 'edition',
        fields: [
          defineField({ name: 'label', type: 'string', description: 'e.g. 4th edition, THE ADAS SHOW 2026' }),
          defineField({ name: 'date', type: 'string', description: 'As it should read, e.g. 3 December 2026' }),
          defineField({ name: 'venue', type: 'string' }),
          defineField({ name: 'note', title: 'Partners / note', type: 'string', description: 'Use the exact relationship, e.g. "In collaboration with ARAI".' }),
          defineField({ name: 'status', type: 'string', initialValue: 'past', options: { list: [{ title: 'Past', value: 'past' }, { title: 'Upcoming', value: 'upcoming' }], layout: 'radio', direction: 'horizontal' } }),
        ],
        preview: { select: { title: 'label', date: 'date', venue: 'venue', status: 'status' }, prepare: ({ title, date, venue, status }: any) => ({ title: `${title || ''}${status === 'upcoming' ? ' · Upcoming' : ''}`, subtitle: [date, venue].filter(Boolean).join(' · ') }) },
      })],
    }),
]
export const platform = defineType({
  name: 'platform',
  title: 'Platform (event property)',
  type: 'document',
  icon: StarIcon,
  fields: [...platformFields(), order],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'tagline', media: 'image' } },
})
export const platformItem = defineType({ name: 'platformItem', title: 'Platform', type: 'object', icon: StarIcon, fields: platformFields(true), preview: { select: { title: 'name', subtitle: 'tagline', media: 'image' } } })
