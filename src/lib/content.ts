import { getCollection } from 'astro:content';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;

export const getProjects = async () => (await getCollection('projects')).toSorted(byOrder);
export const getServices = async () => (await getCollection('services')).toSorted(byOrder);
export const getTeam = async () => (await getCollection('team')).toSorted(byOrder);
export const getQuestions = async () => (await getCollection('faq')).toSorted(byOrder);
export const getPosts = async () =>
  (await getCollection('blog')).toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime());

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
export const formatDate = (date: Date) => dateFormat.format(date);

const priceFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export const formatPrice = (usd: number) => priceFormat.format(usd);
