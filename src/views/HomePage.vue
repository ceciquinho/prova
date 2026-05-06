<template>
  <ion-page>

    <ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button default-href="/login"></ion-back-button>
    </ion-buttons>
    <ion-title>📚 Meus Livros</ion-title>
  </ion-toolbar>
</ion-header>

    <ion-content class="ion-padding">

      <ion-card
        v-for="l in lista"
        :key="l.id"
        :router-link="`/livro/${l.id}`"
      >
        <ion-card-header>
          <ion-card-title>{{ l.titulo }}</ion-card-title>
          <ion-card-subtitle>{{ l.autor }}</ion-card-subtitle>
        </ion-card-header>
      </ion-card>

    </ion-content>

  </ion-page>
</template>

<script setup>
import { computed } from 'vue'
import { livros } from '../data/livros'

import {
  IonPage,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,        
  IonBackButton      
} from '@ionic/vue'

const lista = computed(() => livros.value)
</script>

<style scoped>
ion-content { --background: #f4f6fb; }

ion-card {
  border-radius: 18px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
</style>