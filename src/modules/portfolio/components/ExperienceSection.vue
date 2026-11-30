<script setup lang="ts">
import { useI18n } from "@/modules/i18n/useI18n";
import ArrowIcon from "@/shared/ArrowIcon.vue";
import SectionHeading from "@/shared/SectionHeading.vue";

const { t } = useI18n();
</script>

<template>
  <section id="experience" class="section experience">
    <SectionHeading
      :index="t.experience.index"
      :title="t.experience.title"
      :intro="t.experience.intro"
    />
    <div class="timeline">
      <article
        v-for="(item, index) in t.experience.items"
        :key="item.company"
        class="timeline-item"
        data-reveal
      >
        <div class="timeline-item__meta">
          <span>0{{ index + 1 }}</span>
          <p>{{ item.period }}</p>
          <p>{{ item.location }}</p>
        </div>
        <div class="timeline-item__content">
          <p class="eyebrow">{{ item.role }}</p>
          <h3>
            <a :href="item.url" target="_blank" rel="noreferrer">
              {{ item.company }} <ArrowIcon />
            </a>
          </h3>
          <p class="timeline-item__summary">{{ item.summary }}</p>
          <ul v-if="item.highlights.length">
            <li v-for="highlight in item.highlights" :key="highlight">
              {{ highlight }}
            </li>
          </ul>
          <div
            v-for="product in item.products"
            :key="product.name"
            class="timeline-product"
          >
            <p class="timeline-product__period">{{ product.period }}</p>
            <h4>
              <a :href="product.url" target="_blank" rel="noreferrer">
                {{ product.name }} <ArrowIcon />
              </a>
            </h4>
            <p class="timeline-item__summary">{{ product.summary }}</p>
            <ul>
              <li v-for="highlight in product.highlights" :key="highlight">
                {{ highlight }}
              </li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
