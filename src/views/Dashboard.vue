<template>
  <v-container>
    <h1>Game Hub</h1>

    <v-row>
      <v-col cols="12" md="4">
        <v-card
            class="py-5 cursor-pointer"
            elevation="4"
            color="primary"
            @click="goToWhacAMole"
        >
          <v-card-title>
            Whac-A-Mole
          </v-card-title>

          <v-card-text>
            Smash the moles before time runs out.
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card
            class="py-5 cursor-pointer"
            elevation="4"
            color="secondary"
            @click="goToMaze"
        >
          <v-card-title>
            Maze Navigate
          </v-card-title>

          <v-card-text>
            Navigate the maze and reach the exit.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function goToWhacAMole() {
  router.push("/whac-a-mole");
}

function goToMaze() {
//   router.push("/maze");
}
</script>
<style scoped></style>