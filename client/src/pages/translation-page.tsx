import { FormattedMessage } from 'react-intl';
import {
  RecordButton,
  Container,
  ContentWrapper,
  Header,
  SubTitle,
  Title,
  ControlPanel,
  Message,
} from 'components';
import { useTranslationContext } from 'hooks';

const TranslationPage = () => {
  const { results, targetLanguage } = useTranslationContext();
  return (
    <Container>
      <ContentWrapper>
        <Header>
          <Title>
            <FormattedMessage id="TranslationPage.Header.Title" />
          </Title>
          <SubTitle>
            <FormattedMessage id="TranslationPage.Header.SubTitle" />
          </SubTitle>
        </Header>
        <ControlPanel>
          <RecordButton />
        </ControlPanel>
      </ContentWrapper>
      {results.map((result, index) => (
        <Message
          key={index}
          original={result.original}
          translated={result.translated}
          targetLanguage={targetLanguage}
        />
      ))}
    </Container>
  );
};

export default TranslationPage;
