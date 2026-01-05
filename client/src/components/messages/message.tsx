import styled from '@emotion/styled';
import { FormattedMessage } from 'react-intl';

interface MessageProps {
  original: string;
  translated: string;
  targetLanguage: string;
}

const Message = ({ original, translated, targetLanguage }: MessageProps) => {
  return (
    <MessageContainer>
      <MessageLine>
        <Label>
          <FormattedMessage
            id="TranslationPage.Messages.Message.Label"
            values={{ type: 'Original' }}
          />
        </Label>
        <Text>{original}</Text>
      </MessageLine>
      <MessageLine>
        <Label>
          <FormattedMessage
            id="TranslationPage.Messages.Message.Label"
            values={{ type: 'Translated' }}
          />
        </Label>
        <Text>
          {translated} - {targetLanguage}
        </Text>
      </MessageLine>
    </MessageContainer>
  );
};

const MessageContainer = styled.div`
  padding: 15px;
  background: white;
  border: 1px solid #444;
  border-radius: 8px;
  margin: 20px;
`;

const MessageLine = styled.div`
  display: flex;
  gap: 5px;
  align-items: baseline;
`;

const Label = styled.span`
  color: #888;
  font-weight: 600;
`;

const Text = styled.p``;

export default Message;
