import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { getDefaultSectionData } from '../utils/pageContentSchema';

const PageContentContext = createContext({
  contents: {},
  loaded: false,
  getSection: (pageKey, sectionKey) => getDefaultSectionData(pageKey, sectionKey),
  refreshPageContents: async () => {},
  setSectionOverride: () => {}
});

export const PageContentProvider = ({ children }) => {
  const [contents, setContents] = useState({});
  const [loaded, setLoaded] = useState(false);

  const refreshPageContents = useCallback(async () => {
    try {
      const res = await api.get('/page-contents');
      if (res.data?.success && res.data.contents) {
        setContents(res.data.contents);
      }
    } catch {
      // Falls back seamlessly to schema defaults when backend is unavailable
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    refreshPageContents();
  }, [refreshPageContents]);

  const setSectionOverride = useCallback((pageKey, sectionKey, data) => {
    setContents((prev) => ({
      ...prev,
      [pageKey]: {
        ...(prev[pageKey] || {}),
        [sectionKey]: data
      }
    }));
  }, []);

  const clearSectionOverride = useCallback((pageKey, sectionKey) => {
    setContents((prev) => {
      const nextPage = { ...(prev[pageKey] || {}) };
      delete nextPage[sectionKey];
      return {
        ...prev,
        [pageKey]: nextPage
      };
    });
  }, []);

  const getSection = useCallback(
    (pageKey, sectionKey) => {
      const defaults = getDefaultSectionData(pageKey, sectionKey);
      const override = contents?.[pageKey]?.[sectionKey];
      if (!override || typeof override !== 'object') return defaults;
      return { ...defaults, ...override };
    },
    [contents]
  );

  return (
    <PageContentContext.Provider
      value={{
        contents,
        loaded,
        getSection,
        refreshPageContents,
        setSectionOverride,
        clearSectionOverride
      }}
    >
      {children}
    </PageContentContext.Provider>
  );
};

export const usePageContent = (pageKey) => {
  const ctx = useContext(PageContentContext);
  return {
    loaded: ctx.loaded,
    contents: pageKey ? ctx.contents?.[pageKey] || {} : ctx.contents,
    section: (sectionKey) => ctx.getSection(pageKey, sectionKey),
    refreshPageContents: ctx.refreshPageContents,
    setSectionOverride: ctx.setSectionOverride,
    clearSectionOverride: ctx.clearSectionOverride
  };
};
