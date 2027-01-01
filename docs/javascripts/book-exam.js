import { mountExercise } from './exam-editor.js';

export function mountBookExam(root, execute, reset, el, config) {
  const t = (uk, en) => root.lang === 'en' ? en : uk;
  const hints = {
    mutation: t('Змінилися вхідні дані.', 'Input data changed.'),
    validation: t('Очікується ValueError.', 'Expected ValueError.'),
    answer: t('Перевір фільтри, порядок і тип результату.', 'Check filtering, order and result type.'),
    sequence: t('Перевір порядок викликів і rollback.', 'Check call order and rollback.'),
    success: t('У разі успіху поверни True.', 'Return True on success.'),
    raise: t('Повторно підніми початковий виняток.', 'Re-raise the original exception.')
  };
  mountExercise(root, execute, reset, el, {
    ...config, t,
    key: 'nikoriak.exam.v1/' + root.id.replace(/-exam$/, ''),
    label: t('Код рішення', 'Solution code'),
    prompt: t('Перевір свою відповідь на прикладі.', 'Check your answer against the example.'),
    report(raw, grading) {
      const results = JSON.parse(raw);
      const failures = results.filter(([,status]) => status !== 'ok');
      const passed = results.length - failures.length;
      root.querySelector('.sx-found').hidden = !grading || !passed || failures.length > 0;
      const lines = [(grading ? t('Тести', 'Checks') : t('Проба', 'Trial')) + ' · ' + passed + '/' + results.length];
      for (const [args,status] of (grading ? failures : results).slice(0,3)) {
        lines.push(JSON.stringify(args) + ' → ' + (hints[status] || status));
      }
      if (!grading && !failures.length) lines.push(t('Натисни «Перевірити».', 'Press Check.'));
      return lines.join('\n');
    },
    correct: fields => config.answers.every((value,i) => fields['q'+i].value === String(value)),
    retry: t('Перевір обидві відповіді й спробуй ще раз.', 'Review both answers and try again.'),
    success: t('✓ Іспит складено.', '✓ Exam passed.')
  });
}
