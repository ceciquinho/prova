<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Detalhes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <div v-if="livro" class="box">

        <h2>{{ livro.titulo }}</h2>
        <p class="autor">✍️ {{ livro.autor }}</p>

        <div class="linha"></div>

        <p>{{ livro.descricao }}</p>

      </div>

    </ion-content>

  </ion-page>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { livros } from '../data/livros'

import {
  IonPage, IonContent,
  IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton
} from '@ionic/vue'

const route = useRoute()

const livro = computed(() =>
  livros.value.find(l => l.id == route.params.id)
)
</script>

<style scoped>
ion-content { --background: #f4f6fb; }

.box {
  background: white;
  padding: 20px;
  border-radius: 18px;
}

.autor { color: #666; }

.linha {
  height: 1px;
  background: #ddd;
  margin: 10px 0;
}
</style>