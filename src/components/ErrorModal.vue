<script setup>
import { onMounted, ref } from 'vue';
import { useErrorStore } from '../store/useErrorStore';

const errorStore = useErrorStore();
const closeButton = ref(null);

// 모달이 열리면 닫기 버튼에 포커스 (엔터키로 뒤 화면의 버튼이 다시 눌리는 것을 방지)
onMounted(() => {
  closeButton.value.focus();
});
</script>

<template>
  <div class="modal-backdrop">
    <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="error-message">
      <p id="error-message">{{ errorStore.message }}</p>
      <!-- 서버에 연결하지 못한 경우 등은 에러 코드가 없음 -->
      <p v-if="errorStore.code" class="modal-code">오류 코드: {{ errorStore.code }}</p>
      <button ref="closeButton" type="button" class="modal-button" @click="errorStore.closeError()">닫기</button>
    </div>
  </div>
</template>

<style scoped>
/* TODO: 색상과 크기는 팀의 디자인에 맞게 수정할 것. */

/* 화면 전체를 덮어서 뒤 화면을 클릭할 수 없게 함 */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
}
.modal {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 320px;
  padding: 24px;
  border-radius: 8px;
  background: #ffffff;
  color: #111111;
  text-align: center;
}
.modal p {
  margin: 0;
}
.modal .modal-code {
  font-size: 14px;
  color: #6b6b72;
}
.modal-button {
  min-height: 44px;
  border: none;
  border-radius: 8px;
  background: #2b2b2f;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.modal-button:hover {
  background: #000000;
}
</style>
