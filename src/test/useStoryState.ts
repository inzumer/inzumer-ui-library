import { useState } from 'react';

export const useStoryState = <Value>(arg: Value) => {
  const [previousArg, setPreviousArg] = useState(arg);
  const [value, setValue] = useState(arg);

  if (previousArg !== arg) {
    setPreviousArg(arg);
    setValue(arg);
  }

  return [value, setValue] as const;
};
