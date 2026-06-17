import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { SignIn, SignUp, useUser } from '@clerk/react';
import { AuthLoading, Authenticated, Unauthenticated } from 'convex/react';
import './index.css';
import CharacterSheet from './pages/character_sheet/CharacterSheet';
import Header from './components/Header';
import ErrorScreen from './components/ErrorScreen';
import UserDash from './components/UserDash';
import CharacterList from './pages/character_list/CharacterList';
import NewCharacter from './components/NewCharacter';
import HomeScreen from './components/HomeScreen';
import SideBar from './components/SideBar';
import NewCampaign from './components/NewCampaign';
import CampaignList from './pages/campaign_list/CampaignList';
import CampaignControlPanel from './pages/dm_panel/CampaignControlPanel';

function App() {
  const [sideBar, setSideBar] = useState(false);
  const { user } = useUser();

  return (
    <div>
      <Header sideBar={sideBar} setSideBar={setSideBar} />
      <SideBar
        user={user}
        sideBar={sideBar}
        setSideBar={setSideBar}
      />
      <div className="h-screen pt-16">
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <UserDash
                  firstName={user.firstName}
                  lastName={user.lastName}
                />
              ) : (
                <HomeScreen />
              )
            }
          />
          <Route
            path="/login"
            element={
              <div className="grid h-full place-items-center bg-gradient-to-t from-primary to-secondary">
                <SignIn routing="path" path="/login" signUpUrl="/signup" />
              </div>
            }
          />
          <Route
            path="/signup"
            element={
              <div className="grid h-full place-items-center bg-gradient-to-t from-primary to-secondary">
                <SignUp routing="path" path="/signup" signInUrl="/login" />
              </div>
            }
          />
          <Route
            path="/characters/new"
            element={<ProtectedRoute element={<NewCharacter />} />}
          />
          <Route
            path="/characters"
            element={<ProtectedRoute element={<CharacterList />} />}
          />
          <Route
            path="/characters/:id"
            element={<ProtectedRoute element={<CharacterSheet />} />}
          />
          <Route
            path="/campaigns/new"
            element={<ProtectedRoute element={<NewCampaign />} />}
          />
          <Route
            path="/campaigns"
            element={<ProtectedRoute element={<CampaignList />} />}
          />
          <Route
            path="/campaigns/:id"
            element={<ProtectedRoute element={<CampaignControlPanel />} />}
          />
        </Routes>
      </div>
    </div>
  );
}

function ProtectedRoute({ element }) {
  return (
    <>
      <AuthLoading>
        <div className="grid h-full place-items-center">Loading...</div>
      </AuthLoading>
      <Unauthenticated>
        <ErrorScreen />
      </Unauthenticated>
      <Authenticated>{element}</Authenticated>
    </>
  );
}

export default App;
