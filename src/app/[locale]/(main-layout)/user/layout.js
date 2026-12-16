import UserPageAnimation from '@/src/ui/animation/user-page-animation';
import SideNavigation from '@/src/ui/navigation/side-navigation';

export default function Layout({ children }) {
   return (
      <div className="h-[80dvh] md:h-[82dvh] sm:h-[calc(100dvh-11rem)] sm:pb-16 grid grid-cols-[16rem_1fr] grid-rows-[minmax(0,1fr)] lg:grid-cols-[auto_1fr] sm:grid-cols-1 gap-12 lg:gap-8 md:translate-y-7 sm:translate-none">
         <SideNavigation />
         <UserPageAnimation>{children}</UserPageAnimation>
      </div>
   );
}
