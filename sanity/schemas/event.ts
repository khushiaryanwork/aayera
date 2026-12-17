import { defineField, defineType } from 'sanity'
import { CalendarIcon } from '@sanity/icons/Calendar'

const eventFields = () => [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'sector', title: 'Category', type: 'string', validation: (r) => r.required(),
      description: 'Shown as the label on the event card, e.g. Mobility, Healthcare, Technology.',
    }),
    defineField({
      name: 'badge', title: 'Label before the category', type: 'string',
      description: 'Shown before the category on the homepage card, e.g. Upcoming → "UPCOMING · MOBILITY". If left empty, "Upcoming" is added automatically until the event date has passed.',
    }),
    defineField({ name: 'startDate', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'endDate', type: 'date' }),
    defineField({ name: 'displayDate', title: 'Date text override', type: 'string', description: 'Optional. Replaces the auto-formatted date, e.g. "11–12 Sept 2019".' }),
    defineField({ name: 'location', type: 'string', description: 'Venue / city / country, e.g. "Le Méridien, Bengaluru, India".' }),
    defineField({ name: 'city', title: 'City shown on the card', type: 'string', description: 'Optional. Defaults to the city in Location.' }),
    defineField({ name: 'summary', title: 'Description', type: 'text', rows: 6, description: 'Shown on the News & Events page. Leave a blank line between paragraphs.' }),
    defineField({ name: 'website', title: 'Event website', type: 'url', validation: (r) => r.uri({ scheme: ['http', 'https'] }) }),
    defineField({ name: 'cardImage', title: 'Card photo', type: 'imageWithAlt', description: 'Tall photo used on the home page event cards and hero wall.' }),
    defineField({ name: 'image', title: 'Event artwork', type: 'imageWithAlt', description: 'Original event banner. Used as the card photo if none is set.' }),
]
const eventPreview = {
  select: { title: 'title', date: 'startDate', city: 'city', location: 'location', media: 'cardImage', fallback: 'image' },
  prepare: ({ title, date, city, location, media, fallback }: any) => ({ title, subtitle: [date, city || location].filter(Boolean).join(' · '), media: media || fallback }),
}
export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: eventFields(),
  orderings: [{ title: 'Newest first', name: 'startDesc', by: [{ field: 'startDate', direction: 'desc' }] }],
  preview: eventPreview,
})
/** An event stored inside a page (each page keeps its own list). */
export const eventItem = defineType({ name: 'eventItem', title: 'Event', type: 'object', icon: CalendarIcon, fields: eventFields(), preview: eventPreview })
