import 'server-only';

import { unstable_cache } from 'next/cache';
import { supabaseAdmin } from './supabase-admin';
import { supabase } from '@/src/lib/supabase';
import { notFound } from 'next/navigation';

export async function getArticles() {
   const { data, error } = await supabase
      .from('articles')
      .select(
         'id, category_id, created_at, title, image, image_blur, description, author_id, featured, code, slug, updated_at, first_published_at, authors (full_name), categories(*)',
      )
      .eq('status', 'published')
      .order('id', { ascending: false });

   if (error) throw new Error('Articles could not be loaded');
   return data;
}

export const getArticle = async (slug) => {
   const article = await unstable_cache(
      async () => {
         const { data, error } = await supabaseAdmin
            .from('articles')
            .select(
               '*, categories(*), authors(*), likes(*), comments(*, commenter:users(name, image), replies(*, commenter:users(name, image)))',
            )
            .eq('slug', slug)
            .eq('status', 'published')
            .order('created_at', {
               referencedTable: 'comments',
               ascending: true,
            })
            .order('created_at', {
               referencedTable: 'comments.replies',
               ascending: true,
            })
            .maybeSingle();

         if (error) throw error;
         return data;
      },
      ['article', slug],
      { tags: [`article-${slug}`] },
   )();

   if (!article) notFound();
   return article;
};

export async function getArticleMetadata(slug) {
   const { data, error } = await supabase
      .from('articles')
      .select(
         'id, created_at, updated_at, title, image, description, authors(full_name)',
      )
      .eq('slug', slug)
      .single();

   if (error) notFound();

   return data;
}

export async function getArticleSlugs() {
   const { data } = await supabase.from('articles').select('slug, code');
   return data;
}

export async function getMainArticles() {
   const { data, error } = await supabase
      .from('articles')
      .select('id, title, image, image_blur, description, slug, code')
      .eq('status', 'published')
      .eq('main_feature', 'true')
      .order('index');

   if (error) throw new Error('Articles could not be loaded');
   return data;
}

export async function getCategories() {
   const url = `${process.env.SUPABASE_URL}/rest/v1/categories?select=*,articles(id)&articles.status=eq.published&order=id.asc`;

   const res = await fetch(url, {
      headers: {
         apikey: process.env.SUPABASE_KEY,
         Authorization: `Bearer ${process.env.SUPABASE_KEY}`,
      },
      next: { tags: ['categories'] },
   });

   if (!res.ok) throw new Error('Categories could not be loaded');
   return res.json();
}

export async function getAuthors() {
   const { data, error } = await supabase
      .from('authors')
      .select()
      .order('id', { ascending: true });

   if (error) throw new Error('Authors could not be loaded');
   return data;
}

export async function getUser(email) {
   const { data, error } = await supabaseAdmin
      .from('users')
      .select(
         '*, likes(id, type), bookmarks(*), comments(*, articles (title, slug)), replies(*, articles (title, slug), comments(user_id))',
      )
      .eq('email', email)
      .maybeSingle();

   if (error) throw new Error('User could not be loaded');
   return data;
}

export async function getUsers() {
   const { data, error } = await supabaseAdmin.from('users').select('id');

   if (error) throw new Error('Users could not be loaded');
   return data;
}

export async function getBookmarks() {
   const { data, error } = await supabase.from('bookmarks').select();

   if (error) throw new Error('Bookmarks could not be loaded');
   return data;
}

export async function getBookmarksByID(userID) {
   const { data, error } = await supabase
      .from('bookmarks')
      .select(
         '*, articles (id, created_at, first_published_at, title, image, image_blur, category_id, slug, categories(*))',
      )
      .eq('user_id', userID);

   if (error) throw new Error('Bookmarks could not be loaded');
   return data;
}

export async function getSettings() {
   const { data, error } = await supabase.from('settings').select().single();

   if (error) throw new Error('Setting could not be loaded');
   return data;
}
