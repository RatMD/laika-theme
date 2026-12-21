<template>
    <div class="sidebar-search">
        <form :action="$october.page('blog/search')" method="get">
            <div class="form-control-search">
                <input type="text" name="term" class="form-control" placeholder="Search" value="" />
                <span class="search-icon"></span>
            </div>
        </form>
    </div>

    <div class="sidebar-about">
        <h3>About Us</h3>
        <div v-if="$components?.blogConfig.get('about_this_blog')" v-html="$components?.blogConfig.get('about_this_blog')" />
        <p v-else class="text-secondary">
            Customize this section to tell your visitors a little bit about your publication, writers, content, or something else entirely. Totally up to you.
        </p>
    </div>

    <div class="sidebar-social">
        <SocialLinks :links="$components?.blogConfig.get('social_links', [])" :show-rss-link="true" />
    </div>

    <div v-if="$components?.blogCategories" class="sidebar-categories">
        <h3>Categories</h3>
        <ul class="bullet-list">
            <li v-for="category of $components?.blogCategories.get('items')" :key="category.id"
                :class="{ active: activeBlogCategory === category.slug }">
                <Link page="blog/category" :params="{ slug: category.slug, id: category.id }">
                    {{ category.title }}
                </Link>
            </li>
        </ul>
    </div>

    <div class="sidebar-archives">
        <h3>Archives</h3>
        <ul class="bullet-list">
            <li v-for="date in $components?.blogArchives?.get('items', [] as ArchiveDate[])" :key="date.published_at_year + '-' + date.published_at_month">
                <Link page="blog/archive" :params="{ year: date.published_at_year, month: date.published_at_month }">
                    {{ dayjs(new Date(date.published_at_year, date.published_at_month - 1, 1)).format('MMMM YYYY') }}
                </Link>
            </li>
        </ul>
    </div>
</template>

<script lang="ts" setup>
import { Link, usePayload } from '@rat.md/laika';
import { computed } from 'vue';
import dayjs from '@/resources/support/dayjs';
import SocialLinks from '@/partials/elements/SocialLinks.vue';

interface ArchiveDate {
    published_at_year: number;
    published_at_month: number;
}

const { page } = usePayload();
const activeBlogCategory = computed<string>(() => {
    if (page.value?.component.toLowerCase() !== 'blog/category.vue') {
        return '';
    }

    const match = page.value.url?.match(/^\/blog\/category\/([^/?#]+)/);
    return match?.[1] ? decodeURIComponent(match[1]) : '';
});
</script>
