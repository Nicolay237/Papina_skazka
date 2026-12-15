import { useCallback, useEffect, useState } from "react";
import { getMeta } from "./api";
import { codeFromLocation, setAddress } from "./share";
import TopAppBar from "./components/TopAppBar";
import HomeScreen from "./components/HomeScreen";
import LibraryScreen from "./components/LibraryScreen";
import LoadingScreen from "./components/LoadingScreen";
import ErrorScreen from "./components/ErrorScreen";
import StoryTab from "./tabs/StoryTab";
import ChepukhaTab from "./tabs/ChepukhaTab";

const KID_MODE_KEY = "papina-skazka:kid-mode";
const LIBRARY_KEY = "papina-skazka:library";

function readKidMode() {
  try {
    return window.localStorage.getItem(KID_MODE_KEY) !== "off";
  } catch {
    return true;
  }
}

function readLibrary() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(LIBRARY_KEY) ?? "[]");
    const stories = Array.isArray(stored)
      ? stored.filter((story) => story && typeof story.code === "string" && Array.isArray(story.chapters) && Array.isArray(story.picks) && typeof story.story === "string")
      : null;
    return stories ? { stories, error: false } : { stories: [], error: true };
  } catch {
    return { stories: [], error: true };
  }
}

export default function App() {
  const [meta, setMeta] = useState(null);
  const [metaError, setMetaError] = useState("");
  const [screen, setScreen] = useState(() => (codeFromLocation() ? "story" : "home"));
  const [kidMode, setKidMode] = useState(readKidMode);
  const [snackbar, setSnackbar] = useState(null);
  const [initialCode, setInitialCode] = useState(codeFromLocation);
  const [storyCode, setStoryCode] = useState(null);
  const [libraryState, setLibraryState] = useState(readLibrary);
  const [savedResult, setSavedResult] = useState(null);
  const [storySession, setStorySession] = useState(0);

  const loadMeta = useCallback(() => {
    getMeta()
      .then(setMeta)
      .catch((err) => setMetaError(`Не удалось загрузить копилку слов: ${err.message}.`));
  }, []);

  useEffect(() => {
    loadMeta();
  }, [loadMeta]);

  useEffect(() => {
    setAddress(screen === "story" ? storyCode : null);
  }, [screen, storyCode]);

  useEffect(() => {
    if (!snackbar) return undefined;
    const timer = setTimeout(() => setSnackbar(null), 3000);
    return () => clearTimeout(timer);
  }, [snackbar]);

  const notify = useCallback((message) => setSnackbar({ text: message, id: Date.now() }), []);

  function changeKidMode(on) {
    setKidMode(on);
    try {
      window.localStorage.setItem(KID_MODE_KEY, on ? "on" : "off");
    } catch {
      // Режим останется включён до закрытия страницы.
    }
    notify(on ? "Детский режим включён" : "Детский режим выключен, возможны шутки для взрослых");
  }

  function navigate(nextScreen) {
    setScreen(nextScreen);
    window.scrollTo(0, 0);
  }

  function startStory() {
    setSavedResult(null);
    setInitialCode(null);
    setStorySession((session) => session + 1);
    navigate("story");
  }

  function saveStory(result) {
    const existing = libraryState.stories.find((story) => story.code === result.code);
    if (existing) {
      notify("Эта сказка уже на полке");
      return;
    }

    const nextStories = [{ ...result, savedAt: new Date().toISOString() }, ...libraryState.stories];
    try {
      window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(nextStories));
      setLibraryState({ stories: nextStories, error: false });
      notify("Сказка добавлена на полку");
    } catch {
      notify("Не удалось сохранить сказку. Возможно, в браузере закончилось место.");
    }
  }

  function removeStory(code) {
    const nextStories = libraryState.stories.filter((story) => story.code !== code);
    try {
      window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(nextStories));
      setLibraryState({ stories: nextStories, error: false });
      notify("Сказка удалена с полки");
    } catch {
      notify("Не удалось удалить сказку");
    }
  }

  function openSavedStory(result) {
    setSavedResult(result);
    setStorySession((session) => session + 1);
    navigate("story");
  }

  const isSaved = (code) => libraryState.stories.some((story) => story.code === code);

  return (
    <>
      {screen !== "home" && (
        <TopAppBar
          title={screen === "library" ? "Моя библиотека" : screen === "chepukha" ? "Чепуха" : "Папина сказка"}
          kidMode={kidMode}
          onKidModeChange={changeKidMode}
          onBack={() => navigate("home")}
        />
      )}
      <main className={`app-main${screen === "home" ? " app-main--home" : ""}`}>
        {screen === "home" && <HomeScreen onCreateStory={startStory} onChepukha={() => navigate("chepukha")} onLibrary={() => navigate("library")} />}
        <div className="screen-panel" hidden={screen !== "story"}>
          {metaError ? <ErrorScreen message={metaError} onRetry={() => { setMetaError(""); loadMeta(); }} /> : !meta ? <LoadingScreen /> : (
            <StoryTab
              key={storySession}
              meta={meta}
              kid={kidMode}
              notify={notify}
              initialCode={initialCode}
              savedResult={savedResult}
              onSave={saveStory}
              isSaved={isSaved}
              onCodeChange={setStoryCode}
            />
          )}
        </div>
        <div className="screen-panel" hidden={screen !== "chepukha"}>
          {meta ? <ChepukhaTab meta={meta} kid={kidMode} notify={notify} /> : <LoadingScreen />}
        </div>
        {screen === "library" && (
          <LibraryScreen
            stories={libraryState.stories}
            storageError={libraryState.error}
            onOpen={openSavedStory}
            onRemove={removeStory}
            onCreateStory={startStory}
          />
        )}
      </main>
      {snackbar && <div key={snackbar.id} className="md-snackbar" role="status">{snackbar.text}</div>}
    </>
  );
}
