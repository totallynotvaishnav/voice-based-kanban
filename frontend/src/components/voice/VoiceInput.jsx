import { useState, useEffect } from 'react';
import { Mic, X, Square } from 'lucide-react';
import { useVoiceRecording } from '../../hooks/useVoiceRecording';
import { taskAPI } from '../../services/api';
import ParsedTaskPreview from './ParsedTaskPreview';

export default function VoiceInput({ onTaskCreated }) {
  const { isRecording, transcript, startRecording, stopRecording } = useVoiceRecording();
  const [parsedTask, setParsedTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleStart = () => {
    setIsOpen(true);
    startRecording();
  };

  const handleStop = () => {
    stopRecording();
  };

  const handleCancel = () => {
    stopRecording();
    setIsOpen(false);
  };

  useEffect(() => {
    const processVoiceInput = async () => {
      if (!isRecording && transcript.trim() && isOpen) {
        setLoading(true);
        try {
          const { data } = await taskAPI.parseVoice(transcript);
          setParsedTask(data);
        } catch (error) {
          alert('Failed to parse voice input: ' + error.message);
        } finally {
          setLoading(false);
          setIsOpen(false);
        }
      }
    };

    processVoiceInput();
  }, [isRecording, transcript, isOpen]);

  const handleClosePreview = () => {
    setParsedTask(null);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={handleStart}
        className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 z-40"
      >
        <Mic size={24} />
      </button>

      {/* Bottom Sheet Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
            onClick={handleCancel}
          />

          {/* Sheet */}
          <div className="relative w-full max-w-lg mx-4 mb-4 bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
            <div className="p-6 flex flex-col items-center gap-6">
              
              {/* Header */}
              <div className="w-full flex justify-between items-center text-gray-500">
                <span className="text-sm font-medium animate-pulse">Listening...</span>
                <button 
                  onClick={handleCancel}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Waveform Animation */}
              <div className="flex items-center justify-center gap-1 h-16">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full animate-waveform"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>

              {/* Live Transcript */}
              <div className="w-full text-center min-h-[100px] flex items-center justify-center">
                <p className="text-2xl font-medium text-gray-800 leading-relaxed">
                  {transcript || "Say something..."}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={handleStop}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Square size={20} fill="currentColor" />
                Stop & Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="font-medium text-gray-700">Processing...</span>
          </div>
        </div>
      )}

      {parsedTask && (
        <ParsedTaskPreview
          parsedTask={parsedTask}
          onSave={onTaskCreated}
          onClose={handleClosePreview}
        />
      )}
    </>
  );
}