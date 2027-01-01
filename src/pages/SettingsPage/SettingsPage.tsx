import { SettingsCurrenciesGroup, SettingsDataGroup, SettingsDisplayGroup, SettingsGroups, SettingsStatisticsGroup } from '@/features/settings'
import { AppBurgerButton } from '@/widgets/AppBurgerButton'
import { AppSidebar } from '@/widgets/AppSidebar'
import { HeaderLogo } from '@/widgets/HeaderLogo'
import { Container } from '@/shared/components/Container'
import { Wrapper } from '@/shared/components/Wrapper'
import { Palette } from '@/shared/components/Palette'
import { Header } from '@/shared/components/Header'
import { Page } from '@/shared/components/Page'
import { Main } from '@/shared/components/Main'

export function SettingsPage() {
  return (
    <Page>
      <Wrapper>
        <Header>
          <HeaderLogo />

          <AppBurgerButton />
        </Header>

        <AppSidebar />

        <Main>
          <Container>
            <SettingsGroups>
              <Palette round block>
                <SettingsCurrenciesGroup />
              </Palette>

              <Palette round block>
                <SettingsStatisticsGroup />
              </Palette>

              <Palette round block>
                <SettingsDisplayGroup />
              </Palette>

              <Palette round block>
                <SettingsDataGroup />
              </Palette>
            </SettingsGroups>
          </Container>
        </Main>
      </Wrapper>
    </Page>
  )
}
