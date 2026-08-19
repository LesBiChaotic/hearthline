import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Context Providers
import { ThemeFontProvider } from './context/ThemeFontContext';
import { AuthProfileProvider } from './context/AuthProfileContext';
import { StoryArgProvider } from './context/StoryArgContext';
import { SoundProvider } from './context/SoundContext';
import { SavedCollectionProvider } from './context/SavedCollectionContext';
import { SearchModalProvider } from './context/SearchModalContext';

// Layout
import { MainLayout } from './components/layout/MainLayout';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/public/LoginPage';
import { SignupPage } from './pages/public/SignupPage';
import { AtlasPage } from './pages/public/AtlasPage';
import { TownPage } from './pages/public/TownPage';
import { LegendsPage } from './pages/public/LegendsPage';
import { LegendDetailPage } from './pages/public/LegendDetailPage';
import { CreaturesPage } from './pages/public/CreaturesPage';
import { CreatureDetailPage } from './pages/public/CreatureDetailPage';
import { SightingsPage } from './pages/public/SightingsPage';
import { SightingDetailPage } from './pages/public/SightingDetailPage';
import { MediaPage } from './pages/public/MediaPage';
import { MediaDetailPage } from './pages/public/MediaDetailPage';
import { CommunityPage } from './pages/public/CommunityPage';
import { ThreadDetailPage } from './pages/public/ThreadDetailPage';
import { RoomsPage } from './pages/public/RoomsPage';
import { FieldNotesPage } from './pages/public/FieldNotesPage';
import { CollectionsPage } from './pages/public/CollectionsPage';
import { ContributorsPage } from './pages/public/ContributorsPage';
import { ContributorProfilePage } from './pages/public/ContributorProfilePage';
import { AboutPage } from './pages/public/AboutPage';
import { MethodologyPage } from './pages/public/MethodologyPage';
import { GuidelinesPage } from './pages/public/GuidelinesPage';
import { HelpPage } from './pages/public/HelpPage';
import { StatusPage } from './pages/public/StatusPage';
import { ChangelogPage } from './pages/public/ChangelogPage';

// Account Pages
import { HomePage } from './pages/account/HomePage';
import { ProfilePage } from './pages/account/ProfilePage';
import { EditProfilePage } from './pages/account/EditProfilePage';
import { AvatarCustomizerPage } from './pages/account/AvatarCustomizerPage';
import { SavedPage } from './pages/account/SavedPage';
import { NotificationsPage } from './pages/account/NotificationsPage';
import { HistoryPage } from './pages/account/HistoryPage';
import { SettingsPage } from './pages/account/SettingsPage';

// ARG / Locked Pages
import { PatternLabPage } from './pages/arg/PatternLabPage';
import { PatternLabBodyPage } from './pages/arg/PatternLabBodyPage';
import { PatternLabFacePage } from './pages/arg/PatternLabFacePage';
import { ArchivePage } from './pages/arg/ArchivePage';
import { BackroadPage } from './pages/arg/BackroadPage';
import { TownmouthPage } from './pages/arg/TownmouthPage';
import { LanternPage } from './pages/arg/LanternPage';
import { GreywakePage } from './pages/arg/GreywakePage';
import { ModerationPage } from './pages/arg/ModerationPage';
import { FoundersPage } from './pages/arg/FoundersPage';
import { InternalSynthesisPage } from './pages/arg/InternalSynthesisPage';
import { InternalConvergencePage } from './pages/arg/InternalConvergencePage';
import { CaseNotesPage } from './pages/arg/CaseNotesPage';
import { CaseNotesEvidencePage } from './pages/arg/CaseNotesEvidencePage';
import { CaseNotesTheoriesPage } from './pages/arg/CaseNotesTheoriesPage';

export function App() {
  return (
    <ThemeFontProvider>
      <AuthProfileProvider>
        <StoryArgProvider>
          <SoundProvider>
            <SavedCollectionProvider>
              <SearchModalProvider>
                <BrowserRouter>
                  <Routes>
                    <Route element={<MainLayout />}>
                      {/* Public Routes */}
                      <Route path="/" element={<LandingPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/signup" element={<SignupPage />} />
                      <Route path="/atlas" element={<AtlasPage />} />
                      <Route path="/atlas/town/:townId" element={<TownPage />} />
                      <Route path="/legends" element={<LegendsPage />} />
                      <Route path="/legends/:legendId" element={<LegendDetailPage />} />
                      <Route path="/creatures" element={<CreaturesPage />} />
                      <Route path="/creatures/:creatureId" element={<CreatureDetailPage />} />
                      <Route path="/sightings" element={<SightingsPage />} />
                      <Route path="/sightings/:sightingId" element={<SightingDetailPage />} />
                      <Route path="/media" element={<MediaPage />} />
                      <Route path="/media/:mediaId" element={<MediaDetailPage />} />
                      <Route path="/community" element={<CommunityPage />} />
                      <Route path="/community/thread/:threadId" element={<ThreadDetailPage />} />
                      <Route path="/rooms" element={<RoomsPage />} />
                      <Route path="/rooms/:roomId" element={<CommunityPage />} />
                      <Route path="/field-notes" element={<FieldNotesPage />} />
                      <Route path="/collections" element={<CollectionsPage />} />
                      <Route path="/contributors" element={<ContributorsPage />} />
                      <Route path="/contributors/:userId" element={<ContributorProfilePage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/methodology" element={<MethodologyPage />} />
                      <Route path="/guidelines" element={<GuidelinesPage />} />
                      <Route path="/help" element={<HelpPage />} />
                      <Route path="/status" element={<StatusPage />} />
                      <Route path="/changelog" element={<ChangelogPage />} />

                      {/* Account Routes */}
                      <Route path="/home" element={<HomePage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/profile/edit" element={<EditProfilePage />} />
                      <Route path="/profile/avatar" element={<AvatarCustomizerPage />} />
                      <Route path="/saved" element={<SavedPage />} />
                      <Route path="/notifications" element={<NotificationsPage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="/settings/appearance" element={<SettingsPage />} />
                      <Route path="/settings/accessibility" element={<SettingsPage />} />
                      <Route path="/settings/sound" element={<SettingsPage />} />
                      <Route path="/settings/story-access" element={<SettingsPage />} />
                      <Route path="/history" element={<HistoryPage />} />

                      {/* ARG / Locked Routes */}
                      <Route path="/pattern-lab" element={<PatternLabPage />} />
                      <Route path="/pattern-lab/body" element={<PatternLabBodyPage />} />
                      <Route path="/pattern-lab/face" element={<PatternLabFacePage />} />
                      <Route path="/archive" element={<ArchivePage />} />
                      <Route path="/archive/backroad" element={<BackroadPage />} />
                      <Route path="/archive/townmouth" element={<TownmouthPage />} />
                      <Route path="/archive/lantern" element={<LanternPage />} />
                      <Route path="/archive/greywake" element={<GreywakePage />} />
                      <Route path="/archive/moderation" element={<ModerationPage />} />
                      <Route path="/archive/founders" element={<FoundersPage />} />
                      <Route path="/internal/synthesis" element={<InternalSynthesisPage />} />
                      <Route path="/internal/convergence" element={<InternalConvergencePage />} />
                      <Route path="/case-notes" element={<CaseNotesPage />} />
                      <Route path="/case-notes/evidence" element={<CaseNotesEvidencePage />} />
                      <Route path="/case-notes/theories" element={<CaseNotesTheoriesPage />} />

                      {/* Catch-all fallback */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                  </Routes>
                </BrowserRouter>
              </SearchModalProvider>
            </SavedCollectionProvider>
          </SoundProvider>
        </StoryArgProvider>
      </AuthProfileProvider>
    </ThemeFontProvider>
  );
}

export default App;
