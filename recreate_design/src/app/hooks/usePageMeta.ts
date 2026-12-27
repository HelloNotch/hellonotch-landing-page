import { useEffect } from 'react';
import { HOME_DESCRIPTION, HOME_TITLE } from '../data/marketing';

export { HOME_DESCRIPTION, HOME_TITLE };

/** Keeps the tab title and description right when moving between pages in the app. */
export function usePageMeta(title: string = HOME_TITLE, description: string = HOME_DESCRIPTION) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}