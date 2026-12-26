import { SiteHeader } from "../components/SiteHeader";
import { CardEventPicker, CardSection } from "../features/card";
import { HousePicker } from "../features/house";
import { CustomSquaresPanel, PoolBrowser } from "../features/pool";
import { SharePanel } from "../features/share";
import { useIsMobile } from "../hooks/useIsMobile";
import "./home.css";

export function HomePage(): React.JSX.Element {
  const isMobile = useIsMobile();

  return (
    <div className="wrap">
      <SiteHeader>
        <div className="masthead-side">
          <HousePicker />
          {isMobile ? null : <CardEventPicker />}
        </div>
      </SiteHeader>
      <main>
        <CardSection>
          <CustomSquaresPanel />
        </CardSection>
        <div className="below">
          <SharePanel />
          <PoolBrowser />
        </div>
      </main>
      <footer className="site-footer">
        <p>
          An unofficial fan project, not affiliated with or endorsed by HBO,
          Warner Bros. or J.K. Rowling.
        </p>
        <p className="mono-label">Free space counts. It always counts.</p>
      </footer>
    </div>
  );
}
