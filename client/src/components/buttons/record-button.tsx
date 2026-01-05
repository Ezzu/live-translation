import styled from '@emotion/styled';
import { useTranslationContext } from 'hooks';
import { MicIcon, StopIcon } from 'components';

const RecordButton = () => {
  const { isRecording, startRecording, stopRecording } =
    useTranslationContext();
  const IconComponent = isRecording ? StopIcon : MicIcon;

  return (
    <Button
      onClick={isRecording ? stopRecording : startRecording}
      isRecording={isRecording}
    >
      <IconComponent />
    </Button>
  );
};

const Button = styled.button<{ isRecording: boolean }>`
  height: 80px;
  width: 80px;
  border-radius: 50%;
  border: none;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  background-color: ${({ isRecording }) =>
    isRecording ? '#ff4b5c' : '#4caf50'};

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
  }

  ${({ isRecording }) =>
    isRecording &&
    `
    animation: pulse 1.5s infinite;
  `}

  @keyframes pulse {
    0%,
    100% {
      box-shadow:
        0 4px 6px rgba(0, 0, 0, 0.1),
        0 0 0 rgba(255, 75, 92, 0.7);
    }
    50% {
      box-shadow:
        0 4px 6px rgba(0, 0, 0, 0.1),
        0 0 0 15px rgba(255, 75, 92, 0);
    }
  }
`;

export default RecordButton;
