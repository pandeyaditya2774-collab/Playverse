import { useState } from 'react';
import { Moon, Sun, Bell, Globe, Volume2, Monitor, Smartphone, Trash2, Download, Shield, Info } from 'lucide-react';

export default function SettingsPage() {
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [language, setLanguage] = useState('en');
  const [autoPlay, setAutoPlay] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Customize your PlayVerse experience</p>
      </div>

      {/* Appearance */}
      <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Monitor size={20} className="text-purple-400" />
          <h2 className="text-lg font-semibold text-white">Appearance</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Theme</p>
              <p className="text-sm text-gray-400">Choose your preferred visual theme</p>
            </div>
            <div className="flex bg-gray-700 rounded-xl p-1">
              <button
                onClick={() => setTheme('dark')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${theme === 'dark' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white'}`}
              >
                <Moon size={16} /> Dark
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${theme === 'light' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white'}`}
              >
                <Sun size={16} /> Light
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell size={20} className="text-blue-400" />
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Push Notifications</p>
              <p className="text-sm text-gray-400">Receive notifications about game updates and events</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors ${notifications ? 'bg-purple-500' : 'bg-gray-600'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Sound Effects</p>
              <p className="text-sm text-gray-400">Enable sound effects while playing games</p>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`w-12 h-6 rounded-full transition-colors ${soundEnabled ? 'bg-purple-500' : 'bg-gray-600'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${soundEnabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Gameplay */}
      <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Volume2 size={20} className="text-green-400" />
          <h2 className="text-lg font-semibold text-white">Gameplay</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Auto-play Games</p>
              <p className="text-sm text-gray-400">Automatically start games when selected</p>
            </div>
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`w-12 h-6 rounded-full transition-colors ${autoPlay ? 'bg-purple-500' : 'bg-gray-600'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${autoPlay ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Language */}
      <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe size={20} className="text-cyan-400" />
          <h2 className="text-lg font-semibold text-white">Language & Region</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium">Language</p>
            <p className="text-sm text-gray-400">Select your preferred language</p>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-purple-500"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="ja">日本語</option>
            <option value="zh">中文</option>
          </select>
        </div>
      </section>

      {/* Data & Storage */}
      <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Smartphone size={20} className="text-orange-400" />
          <h2 className="text-lg font-semibold text-white">Data & Storage</h2>
        </div>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
            <div className="flex items-center gap-3">
              <Download size={18} className="text-gray-400" />
              <div className="text-left">
                <p className="text-white text-sm font-medium">Export Data</p>
                <p className="text-xs text-gray-500">Download your game data and progress</p>
              </div>
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
            <div className="flex items-center gap-3">
              <Trash2 size={18} className="text-red-400" />
              <div className="text-left">
                <p className="text-white text-sm font-medium">Clear Cache</p>
                <p className="text-xs text-gray-500">Free up storage space</p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* About */}
      <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Info size={20} className="text-gray-400" />
          <h2 className="text-lg font-semibold text-white">About PlayVerse</h2>
        </div>
        <div className="space-y-2 text-sm text-gray-400">
          <p>PlayVerse is a free gaming platform where everyone can play without limits.</p>
          <p>Version 1.0.0</p>
          <p className="text-xs text-gray-600 mt-4">All games are completely free. No subscriptions or hidden fees.</p>
        </div>
      </section>
    </div>
  );
}
