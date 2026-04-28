<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/login"></ion-back-button>
        </ion-buttons>
        <ion-title>Cadastro</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <div class="box">
        <ion-input placeholder="Nome"></ion-input>
        <ion-input placeholder="E-mail"></ion-input>
        <ion-input type="password" placeholder="Senha"></ion-input>
        <ion-input type="password" placeholder="Confirmar senha"></ion-input>

        <ion-button expand="block">Cadastrar</ion-button>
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
ion-input { margin-bottom: 10px; }
</style>