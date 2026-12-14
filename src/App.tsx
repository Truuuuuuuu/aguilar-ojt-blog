import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import Home from "./pages/Home"
import Weekly from "./pages/Weekly"
import Profile from "./pages/Profile"
import Footer from "./components/Footer"
import { useLayoutEffect, useState } from "react"

export function App() {
  const [activeTab, setActiveTab] = useState("home")

  // Opening the Profile tab (from the tab bar, footer or any "explore" link)
  // always starts at the top of the page instead of the previous scroll spot.
  useLayoutEffect(() => {
    if (activeTab === "profile") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    }
  }, [activeTab])

  const handleExplore = (tab: string) => {
    setActiveTab(tab)
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col justify-center scroll-smooth">
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="mx-auto w-full p-5"
      >
        <TabsList
          variant="line"
          className="sticky top-0 z-50 flex w-full justify-center bg-background"
        >
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>
        <TabsContent value="home">
          <Home onExplore={handleExplore} />
        </TabsContent>

        <TabsContent value="weekly">
          <Weekly onExplore={handleExplore} />
        </TabsContent>

        <TabsContent value="profile">
          <Profile onExplore={handleExplore} />
        </TabsContent>
      </Tabs>

      <Footer onExplore={handleExplore} />
    </main>
  )
}

export default App
