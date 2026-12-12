(() => {
  'use strict';
  const notes = document.querySelector('#design-notes');
  const opener = document.querySelector('[data-open-notes]');
  if (notes && opener) {
    opener.addEventListener('click', () => { notes.showModal(); document.body.style.overflow = 'hidden'; });
    notes.querySelector('[data-close-notes]').addEventListener('click', () => notes.close());
    notes.addEventListener('close', () => { document.body.style.overflow = ''; opener.focus(); });
  }
  const form = document.querySelector('#brief-form');
  const result = document.querySelector('#brief-result');
  const output = document.querySelector('#brief-text');
  const status = document.querySelector('#copy-status');
  if (!form || !result || !output || !status) return;
  const clearResult = () => { result.hidden = true; output.value = ''; status.textContent = ''; };
  form.addEventListener('input', clearResult);
  form.addEventListener('change', clearResult);
  form.addEventListener('reset', clearResult);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(form);
    const read = name => String(values.get(name) || '').trim();
    const area = read('area');
    output.value = [
      '[MORU 프로젝트 상담 준비 초안]',
      `공간 유형: ${read('business')}`,
      `요청 범위: ${read('scope')}`,
      `지역: ${read('region') || '아직 정하지 않았습니다.'}`,
      `예상 면적: ${area ? `${area}㎡` : '아직 확인하지 못했습니다.'}`,
      `희망 일정: ${read('schedule')}`,
      `가장 바꾸고 싶은 점: ${read('concern') || '상담하며 함께 정리하고 싶습니다.'}`,
      '',
      '상담 전에 준비할 자료: 현장 사진 / 도면이 있다면 도면 / 참고하고 싶은 공간',
      '※ 이 내용은 브라우저에서 만든 초안이며, 스튜디오에 전송되지 않았습니다.'
    ].join('\n');
    result.hidden = false;
    status.textContent = '초안을 만들었습니다. 확인 후 복사할 수 있습니다.';
    output.focus();
  });
  document.querySelector('[data-copy-brief]').addEventListener('click', async () => {
    if (!output.value) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(output.value);
      status.textContent = '상담 준비 초안을 복사했습니다. 외부로 전송되지 않았습니다.';
    } catch {
      output.focus(); output.select();
      status.textContent = '자동 복사가 지원되지 않아 본문을 선택했습니다. 복사 단축키나 길게 누르기를 이용해 주세요.';
    }
  });
})();
