import HeroSection from './components/HeroSection'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-start">
      <main className="w-full">
        <HeroSection />
        {/* محتوى إضافي أسفل الـ Hero عند الحاجة */}
      </main>
    </div>
  )
}

export default App
