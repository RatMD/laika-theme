<template>
    <div v-if="images.length" class="control-gallery-slider">
        <div class="row g-3">
            <div v-for="image in visibleImages" :key="image.source" class="col-12 col-sm-6 col-lg-4">
                <a :href="image.source" target="_blank" rel="noopener">
                    <img :src="image.source" class="w-100 rounded shadow-sm object-fit-cover"
                        :style="{ aspectRatio: width + ' / ' + height, objectFit: 'cover' }"
                        :alt="image.title || image.description || 'Gallery image'" />
                </a>
                <h3 v-if="image.title">{{ image.title }}</h3>
                <p v-if="image.description">{{ image.description }}</p>
            </div>
        </div>
        <div v-if="pages > 1" class="d-flex justify-content-center gap-2 my-3">
            <button type="button" class="btn btn-sm btn-light" aria-label="Previous" @click="page = (page + pages - 1) % pages">‹</button>
            <button v-for="n in pages" :key="n" type="button" class="btn btn-sm"
                :class="page === n - 1 ? 'btn-primary' : 'btn-light'" :aria-current="page === n - 1 ? 'page' : undefined"
                @click="page = n - 1">{{ n }}</button>
            <button type="button" class="btn btn-sm btn-light" aria-label="Next" @click="page = (page + 1) % pages">›</button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useOctober } from '@rat.md/laika';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

interface GalleryImage {
    path?: string;
    title?: string;
    description?: string;
}

const props = withDefaults(defineProps<{
    gallery?: Array<GalleryImage | string>;
    width?: number;
    height?: number;
}>(), {
    gallery: () => [],
    width: 640,
    height: 640,
});

const october = useOctober();
const fallbackImages = Object.values(import.meta.glob('@/assets/images/stock/*.png', {
    eager: true,
    import: 'default',
})) as string[];

const images = computed(() => {
    const sourceImages = props.gallery.length ? props.gallery : fallbackImages;
    return sourceImages.map((image) => {
        const rawPath = typeof image === 'string' ? image : (image.path ?? '');
        const source = rawPath.startsWith('http') || rawPath.startsWith('/themes/') || rawPath.startsWith('/storage/')
            ? rawPath
            : october.media(rawPath);
        return {
            source,
            title: typeof image === 'string' ? '' : (image.title ?? ''),
            description: typeof image === 'string' ? '' : (image.description ?? ''),
        };
    });
});

const page = ref(0);
const perPage = ref(3);
const pages = computed(() => Math.ceil(images.value.length / perPage.value));
const visibleImages = computed(() => images.value.slice(page.value * perPage.value, (page.value + 1) * perPage.value));

function updateSize() {
    perPage.value = window.innerWidth < 576 ? 1 : window.innerWidth < 992 ? 2 : 3;
}

watch([images, perPage], () => { page.value = 0; });
onMounted(() => {
    updateSize();
    window.addEventListener('resize', updateSize);
});
onUnmounted(() => window.removeEventListener('resize', updateSize));
</script>
