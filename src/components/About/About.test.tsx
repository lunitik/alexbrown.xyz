import About from './About';
import { render } from '../../utils/test-utils';
import { act } from 'react-dom/test-utils';

describe('About Component', () => {
  // Mock lazy loaded components and useTranslation hook before each test
  vi.mock('../ProfileImage/ProfileImage', () => <div data-testid="profile-image">Mocked Profile Image</div>);
  vi.mock('../InterestsScroller/InterestsScroller', () => <div data-testid="interests-scroller">Mocked Interests Scroller</div>);
  vi.mock('react-i18next', () => ({
      // this mock makes sure any components using the translate hook can use it without a warning being shown
      useTranslation: () => {
        return {
          t: (str: string) => str,
          i18n: {
            changeLanguage: () => new Promise(() => {}),
          },
        };
      },
      initReactI18next: {
        type: '3rdParty',
        init: () => {},
      },
    }));

  it('renders the about section with correct elements', async () => {
    await act(async () => {
        const { getByText, getByTestId } = render(<About />);
    
        // Check for heading
        expect(getByText('about__heading')).toBeInTheDocument();
    
        // Check for profile image
        expect(getByTestId('profile-image')).toBeInTheDocument();
    
        // Check for personal statement heading and text
        expect(getByText('about__personalstatement__heading')).toBeInTheDocument();
        expect(getByText('about__personalstatement__text')).toBeInTheDocument();
    
        // Check for interests scroller
        expect(getByTestId('interests-scroller')).toBeInTheDocument();
    });
  });
});
