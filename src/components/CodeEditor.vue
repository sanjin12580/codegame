<script setup>
import { ref, watch } from 'vue';

const props = defineProps({ modelValue: { type: String, default: '' } });
const emit = defineEmits(['update:modelValue', 'run']);

const textareaEl = ref(null);
const lineNums = ref('1');

watch(() => props.modelValue, updateLines, { immediate: true });

function updateLines() {
  const n = (props.modelValue || '').split('\n').length;
  let s = '';
  for (let i = 1; i <= n; i++) s += i + '\n';
  lineNums.value = s;
}

function onInput(e) { emit('update:modelValue', e.target.value); }

function onKeydown(e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const el = e.target;
    const start = el.selectionStart, end = el.selectionEnd;
    const v = el.value;
    el.value = v.slice(0, start) + '  ' + v.slice(end);
    el.selectionStart = el.selectionEnd = start + 2;
    emit('update:modelValue', el.value);
  } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    emit('run');
  }
}

function syncScroll(e) {
  const nums = textareaEl.value?.previousElementSibling;
  if (nums) nums.scrollTop = e.target.scrollTop;
}
</script>

<template>
  <div class="editor-wrap">
    <pre class="line-nums" aria-hidden="true">{{ lineNums }}</pre>
    <textarea
      ref="textareaEl"
      class="code-editor"
      spellcheck="false"
      autocomplete="off"
      autocapitalize="off"
      :value="modelValue"
      @input="onInput"
      @keydown="onKeydown"
      @scroll="syncScroll"
    ></textarea>
  </div>
</template>
