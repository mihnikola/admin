import { AuthProvider } from "@/contexts/AuthContext";
import { CompanyProvider } from "@/contexts/CompanyContext";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import { ReservationProvider } from "@/contexts/ReservationContext";
import NotificationWrapper from "./NotificationWrapper";
import { AppointmentProvider } from "@/contexts/AppointmentContext";
import { HomeDataProvider } from "@/contexts/HomeDataContext";
import { ServicesProvider } from "@/contexts/ServiceContext";
import { BarbersProvider } from "@/contexts/BarberContext";
import { CategoriesProvider } from "@/contexts/CategoriesContext";
import { ServiceCategoryProvider } from "@/contexts/ServiceCategoryContext";
import { InternetProvider } from "@/contexts/InternetContext";
import { GlobalErrorProvider } from "@/contexts/GlobalErrorContext";
import GlobalErrorHandler from "@/shared-components/GlobalErrorHandler";

import type { ReactNode } from "react";

/** App-wide data providers. The navigation theme is set in app/_layout.tsx (follows the brand palette). */
export default function AppInitialized(props: { children: ReactNode }) {
  return (
    <>
      <InternetProvider>
        <LocalizationProvider>
          <CompanyProvider>
            <AuthProvider>
              <NotificationWrapper>
                <GlobalErrorProvider>
                  <GlobalErrorHandler />
                  <HomeDataProvider>
                    <ReservationProvider>
                      <AppointmentProvider>
                        <ServiceCategoryProvider>
                          <ServicesProvider>
                            <BarbersProvider>
                              <CategoriesProvider>
                                {props.children}
                              </CategoriesProvider>
                            </BarbersProvider>
                          </ServicesProvider>
                        </ServiceCategoryProvider>

                      </AppointmentProvider>
                    </ReservationProvider>
                  </HomeDataProvider>
                </GlobalErrorProvider>
              </NotificationWrapper>
            </AuthProvider>
          </CompanyProvider>
        </LocalizationProvider>
      </InternetProvider>
    </>
  );
}
