export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-border py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
            <p>© {currentYear} Prasun Sharma. All rights reserved.</p>
            <p>™ Business Analytics Portfolio</p>
          </div>
          <div className="text-xs text-muted-foreground">
            <p>Designed and developed with passion for data-driven insights</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
