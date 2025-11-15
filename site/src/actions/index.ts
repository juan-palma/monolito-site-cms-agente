import { defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import { getPayload } from 'payload';
import { config } from 'cms';

export const server = {
  addPost: defineAction({
    input: z.object({
      title: z.string(),
    }),
    accept: 'json',
    handler: async (input) => {
      try {
        const payload = await getPayload({ config })
        return payload.create({ collection: 'posts', data: input })
      } catch (error) {
        console.error('Error creating post:', error)
        throw new Error('Failed to create post')
      }
    },
  }),
  deletePost: defineAction({
    input: z.object({
      id: z.string().regex(/^[0-9a-fA-F]{24}$/),
    }),
    accept: 'json',
    handler: async (input) => {
      try {
        const payload = await getPayload({ config })
        return payload.delete({ collection: 'posts', id: input.id })
      } catch (error) {
        console.error('Error deleting post:', error)
        throw new Error('Failed to delete post')
      }
    },
  }),
}
