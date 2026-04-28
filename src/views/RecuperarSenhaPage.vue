<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/login"></ion-back-button>
        </ion-buttons>
        <ion-title>Recuperar</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <div class="box">
        <ion-input placeholder="Digite seu e-mail"></ion-input>
        <ion-button expand="block">Recuperar</ion-button>
      </div>

    </ion-content>

  </ion-page>
</template>

<script setup>
import {
  IonPage, IonContent, IonInput, IonButton,
  IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton
} from '@ionic/vue'
</script>

<style scoped>
ion-content { --background: #f4f6fb; }
.box {
  background: white;
  padding: 20px;
  border-radius: 18px;
}
</style>