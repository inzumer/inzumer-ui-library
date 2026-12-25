import { useCallback, type Ref } from 'react';

const assignRef = <T>(ref: Ref<T> | undefined, node: T | null): void => {
  if (typeof ref === 'function') {
    ref(node);
  } else if (ref) {
    ref.current = node;
  }
};

export const useMergedRef = <T>(first?: Ref<T>, second?: Ref<T>, third?: Ref<T>) =>
  useCallback(
    (node: T | null) => {
      assignRef(first, node);
      assignRef(second, node);
      assignRef(third, node);
    },
    [first, second, third],
  );
