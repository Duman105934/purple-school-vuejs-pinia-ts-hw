<script lang="ts" setup>
import { useMeditationsListStore } from '@/stores/meditations.store.ts'
import { computed } from 'vue'
import IconBackspace from '@/components/icons/player/IconBackspace.vue'
import IconRepeat from '@/components/icons/player/IconRepeat.vue'
import IconPause from '@/components/icons/player/IconPause.vue'
import IconPlay from '@/components/icons/player/IconPlay.vue'
import IconComplite from '@/components/icons/player/IconComplite.vue'
import ButtonPlayerIcon from '@/components/button/ButtonPlayerIcon.vue'

const props = defineProps<{ id: number }>()
const store = useMeditationsListStore()
const item = computed(() => store.meditationsList.data.meditations.find((m) => m.id === props.id))
</script>

<template>
  <div class="player">
    <div class="player-timer">
      <img
        alt="Фоновая картинка проигрывателя"
        class="player-duration-bg"
        src="../../../../public/player-bg.png"
      />
      <span class="player-duration">{{ item?.duration_min }} min</span>
    </div>
    <div class="player-feeling">
      <h1 class="feeling-title">{{ item?.title }}</h1>
      <span class="feeling-description">{{ item?.description }}</span>
    </div>
    <div class="player-buttons">
      <ButtonPlayerIcon @click="store.setPlayerStatus({ status: 'backspace' })">
        <IconBackspace />
      </ButtonPlayerIcon>

      <ButtonPlayerIcon
        v-if="store.playerStatus.status == 'pause'"
        @click="store.setPlayerStatus({ status: 'play' })"
      >
        <IconPause />
      </ButtonPlayerIcon>

      <ButtonPlayerIcon
        v-if="store.playerStatus.status == 'play'"
        @click="store.setPlayerStatus({ status: 'pause' })">
        <IconPlay />
      </ButtonPlayerIcon>

      <ButtonPlayerIcon
        v-if="store.playerStatus.status == 'complete'"
        @click="store.setPlayerStatus({ status: 'complete' })">
        <IconComplite />
      </ButtonPlayerIcon>

      <ButtonPlayerIcon @click="store.setPlayerStatus({ status: 'repeat' })">
        <IconRepeat />
      </ButtonPlayerIcon>
    </div>
  </div>
</template>

<style scoped>
.player {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 86px;
  gap: 27px;
}

.player-timer {
  position: relative;
  width: 250px;
  height: 250px;
}

.player-duration-bg {
  position: absolute;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  inset: 0; /* top:0; right:0; bottom:0; left:0; */
}

.player-duration {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  font-size: 44px;
  font-weight: 400;
  text-align: center;
  color: #fff;
  transform: translate(-50%, -50%);
}

.player-feeling {
  max-width: 800px;
  text-align: center;
}

.feeling-title {
  font-size: 35px;
  font-weight: 500;
  color: #fff;
}

.feeling-description {
  font-size: 25px;
  font-weight: 400;
  text-align: center;
  color: #fff;
}

.player-buttons {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 33px;
}
</style>
