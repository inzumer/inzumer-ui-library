import { useDelayedUnmount, useDismissableLayer } from '@hooks';
import { cn, idAttributes } from '@utils';
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import {
  fieldLabelInsets,
  type FieldControlStyleProps,
} from '@components/atoms/Field/Field.styles';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { CheckIcon, ExpandMoreIcon } from '@components/atoms/Icons';
import { inputStyles } from '@components/atoms/Input/Input.styles';
import { RichText } from '@components/atoms/RichText';
import { selectChevronStyles } from '@components/atoms/Select/Select.styles';
import type { DropdownOption } from '../Dropdown';
import {
  DROPDOWN_EXIT_MS,
  dropdownCheckStyles,
  dropdownChevronStyles,
  dropdownOptionStyles,
} from '../Dropdown/Dropdown.styles';
import {
  searchDropdownEmptyStyles,
  searchDropdownFieldStyles,
  searchDropdownPanelStyles,
} from './SearchDropdown.styles';

export type SearchDropdownProps = FieldControlStyleProps & {
  label: string;
  options: readonly DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  searchPlaceholder: string;
  emptyText: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  'data-track'?: string;
  name?: string;
  className?: string;
};

const searchable = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

export const SearchDropdown = forwardRef<HTMLInputElement, SearchDropdownProps>(
  (
    {
      label,
      options,
      value,
      onChange,
      searchPlaceholder,
      emptyText,
      placeholder,
      hint,
      error,
      disabled,
      required,
      id: idProp,
      'data-track': track,
      name,
      inputSize,
      state,
      rounded,
      className,
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const listId = `${id}-listbox`;
    const containerRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const [query, setQuery] = useState<string | null>(null);
    const [lastQuery, setLastQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);

    const open = query !== null;
    const { mounted } = useDelayedUnmount(open, DROPDOWN_EXIT_MS);
    const listed = open || mounted;
    const fallback = placeholder ? undefined : options[0];
    const selected = options.find((option) => option.value === value) ?? fallback;
    const selectedLabel = selected?.label ?? '';
    const results = listed
      ? options.filter((option) => searchable(option.label).includes(searchable(lastQuery)))
      : [];
    const activeOption = open ? results[activeIndex] : undefined;
    const labelInset = rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined;

    const closeList = useCallback(() => setQuery(null), []);
    useDismissableLayer(open, closeList, containerRef);

    const optionId = (option: DropdownOption) => `${id}-option-${options.indexOf(option)}`;

    useEffect(() => {
      const revealPanel = () => panelRef.current?.scrollIntoView?.({ block: 'nearest' });
      const viewport = open ? window.visualViewport : null;

      if (open) {
        revealPanel();
      }

      viewport?.addEventListener('resize', revealPanel);

      return () => viewport?.removeEventListener('resize', revealPanel);
    }, [open]);

    useEffect(() => {
      listRef.current?.children[activeIndex]?.scrollIntoView?.({ block: 'nearest' });
    }, [activeIndex, query]);

    const filterBy = (text: string) => {
      setQuery(text);
      setLastQuery(text);
    };

    const openList = () => {
      setActiveIndex(selected ? options.indexOf(selected) : 0);
      filterBy('');
    };

    const toggleList = open ? closeList : openList;

    const choose = (option: DropdownOption) => {
      if (option.value !== value) {
        onChange(option.value);
      }

      closeList();
    };

    const search = ({ target }: ChangeEvent<HTMLInputElement>) => {
      setActiveIndex(0);
      filterBy(open ? target.value : target.value.replace(selectedLabel, ''));
    };

    const closedKeys: Record<string, () => void> = {
      ArrowDown: openList,
      ArrowUp: openList,
      Enter: openList,
    };

    const openKeys: Record<string, () => void> = {
      ArrowDown: () => setActiveIndex(Math.max(0, Math.min(results.length - 1, activeIndex + 1))),
      ArrowUp: () => setActiveIndex(Math.max(0, activeIndex - 1)),
      Enter: () => activeOption && choose(activeOption),
      Escape: closeList,
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      const action = (open ? openKeys : closedKeys)[event.key];

      if (action) {
        event.preventDefault();
        event.stopPropagation();
        action();
      }
    };

    return (
      <Field
        id={id}
        label={label}
        labelClassName={labelInset}
        errorClassName={labelInset}
        hint={hint}
        error={error}
        className={className}
      >
        <div ref={containerRef} className="relative">
          <input
            ref={ref}
            {...idAttributes(idProp, track)}
            id={id}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={activeOption && optionId(activeOption)}
            {...fieldAria(id, { hint, error })}
            aria-required={required || undefined}
            disabled={disabled}
            placeholder={open ? searchPlaceholder : placeholder}
            value={query ?? selectedLabel}
            onChange={search}
            onClick={query ? undefined : toggleList}
            onKeyDown={handleKeyDown}
            onBlur={closeList}
            className={inputStyles({
              state: error ? 'error' : state,
              inputSize,
              rounded,
              className: cn(searchDropdownFieldStyles, !open && 'caret-transparent'),
            })}
          />
          <ExpandMoreIcon
            className={iconStyles({
              className: cn(selectChevronStyles, dropdownChevronStyles, open && 'rotate-180'),
            })}
          />
          {name && <input type="hidden" name={name} value={value} />}
          <div
            ref={panelRef}
            role="presentation"
            hidden={!open}
            onMouseDown={(event) => event.preventDefault()}
            className={searchDropdownPanelStyles}
          >
            <ul ref={listRef} id={listId} role="listbox" aria-label={label}>
              {results.map((option, index) => (
                <li
                  key={option.value}
                  id={optionId(option)}
                  data-testid={idProp && optionId(option)}
                  data-track={option.track}
                  role="option"
                  aria-selected={option === selected}
                  onPointerMove={() => setActiveIndex(index)}
                  onClick={() => choose(option)}
                  className={dropdownOptionStyles({
                    active: index === activeIndex,
                    selected: option === selected,
                  })}
                >
                  <RichText as="span" variant="s3" className="text-inherit">
                    {option.label}
                  </RichText>
                  {option === selected && (
                    <CheckIcon className={iconStyles({ className: dropdownCheckStyles })} />
                  )}
                </li>
              ))}
            </ul>
            <div role="status">
              {listed && results.length === 0 && (
                <RichText variant="s3" className={searchDropdownEmptyStyles}>
                  {emptyText}
                </RichText>
              )}
            </div>
          </div>
        </div>
      </Field>
    );
  },
);

SearchDropdown.displayName = 'SearchDropdown';
