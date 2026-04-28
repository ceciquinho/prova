<template>
  <ion-page>
    <ion-content class="ion-padding">

      <h2>Login</h2>

      <ion-input placeholder="E-mail"></ion-input>
      <ion-input type="password" placeholder="Senha"></ion-input>

      <!-- 🔥 TESTE DIRETO -->
      <ion-button expand="block" router-link="/home">
        Entrar
      </ion-button>

      <ion-button fill="clear" router-link="/cadastro">
        Criar conta
      </ion-button>

      <ion-button fill="clear" router-link="/recuperar">
        Esqueci a senha
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonContent, IonInput, IonButton } from '@ionic/vue'
</script>