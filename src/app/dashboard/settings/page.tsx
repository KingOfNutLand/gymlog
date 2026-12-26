'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { exportData, importData, clearAllData } from '@/lib/storage';
import { toKg } from '@/lib/units';
import { useT } from '@/lib/i18n';
import { Button, Card, CardTitle, CardDescription, Input } from '@/components/ui';
import { BodyMeasurement } from '@/types';

export default function SettingsPage() {
  const { userData, setTheme, setUnit, setLanguage, refreshData, addBodyMeasurement } = useStore();
  const t = useT();
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [measurement, setMeasurement] = useState({ weight: '', waist: '', bodyFat: '' });
  const [savingMeasurement, setSavingMeasurement] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const json = await exportData();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gymlog-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      alert(t('Export failed'));
    } finally {
      setExporting(false);
    }
  };

  const handleImport = async () => {
    if (!importFile) return;
    setImporting(true);
    setImportError(null);
    try {
      const text = await importFile.text();
      await importData(text);
      await refreshData();
      alert(t('Import successful'));
      setImportFile(null);
    } catch {
      setImportError(t('Invalid or corrupted file'));
    } finally {
      setImporting(false);
    }
  };

  const handleClearAll = async () => {
    setClearing(true);
    try {
      await clearAllData();
      await refreshData();
      setShowClearConfirm(false);
      alert(t('All data cleared'));
    } catch {
      alert(t('Clear failed'));
    } finally {
      setClearing(false);
    }
  };

  const handleSaveMeasurement = async () => {
    const weightInput = measurement.weight.trim() ? parseFloat(measurement.weight) : undefined;
    // Input is typed in the display unit; stored values are always kg.
    const weight = weightInput !== undefined && !Number.isNaN(weightInput) ? toKg(weightInput, userData.unit) : undefined;
    const waist = measurement.waist.trim() ? parseFloat(measurement.waist) : undefined;
    const bodyFat = measurement.bodyFat.trim() ? parseFloat(measurement.bodyFat) : undefined;

    if (weight === undefined && waist === undefined && bodyFat === undefined) return;

    setSavingMeasurement(true);
    try {
      const entry: BodyMeasurement = {
        id: `measurement-${Date.now()}`,
        date: Date.now(),
        ...(weight !== undefined ? { weight } : {}),
        ...(waist !== undefined && !Number.isNaN(waist) ? { waist } : {}),
        ...(bodyFat !== undefined && !Number.isNaN(bodyFat) ? { bodyFat } : {}),
      };
      await addBodyMeasurement(entry);
      setMeasurement({ weight: '', waist: '', bodyFat: '' });
      await refreshData();
    } catch {
      alert(t('Failed to save measurement'));
    } finally {
      setSavingMeasurement(false);
    }
  };

  const stats = {
    workouts: userData.workouts.length,
    measurements: userData.bodyMeasurements.length,
    totalVolume: userData.workouts.reduce((sum, w) => sum + w.totalVolume, 0),
    totalSets: userData.workouts.reduce((sum, w) => sum + w.totalSets, 0),
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {t('Settings')}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          {t('Manage your data and customize the app')}
        </p>
      </div>

      {/* Appearance */}
      <Card variant="outlined" padding="md">
        <CardTitle className="mb-4">{t('Appearance')}</CardTitle>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              {t('Theme')}
            </label>
            <div className="flex gap-2">
              <Button
                variant={userData.theme === 'light' ? 'primary' : 'secondary'}
                onClick={() => setTheme('light')}
                className="flex-1"
              >
                ☀️ {t('Light')}
              </Button>
              <Button
                variant={userData.theme === 'dark' ? 'primary' : 'secondary'}
                onClick={() => setTheme('dark')}
                className="flex-1"
              >
                🌙 {t('Dark')}
              </Button>
              <Button
                variant={userData.theme === 'system' ? 'primary' : 'secondary'}
                onClick={() => setTheme('system')}
                className="flex-1"
              >
                💻 {t('System')}
              </Button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              {t('Language')}
            </label>
            <div className="flex gap-2">
              <Button
                variant={userData.language === 'en' ? 'primary' : 'secondary'}
                onClick={() => setLanguage('en')}
                className="flex-1"
              >
                English
              </Button>
              <Button
                variant={userData.language === 'th' ? 'primary' : 'secondary'}
                onClick={() => setLanguage('th')}
                className="flex-1"
              >
                ไทย
              </Button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              {t('Weight Unit')}
            </label>
            <div className="flex gap-2">
              <Button
                variant={userData.unit === 'kg' ? 'primary' : 'secondary'}
                onClick={() => setUnit('kg')}
                className="flex-1"
              >
                {t('Kilograms (kg)')}
              </Button>
              <Button
                variant={userData.unit === 'lb' ? 'primary' : 'secondary'}
                onClick={() => setUnit('lb')}
                className="flex-1"
              >
                {t('Pounds (lb)')}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card variant="outlined" padding="md">
        <CardTitle className="mb-2">{t('Data Management')}</CardTitle>
        <CardDescription className="mb-6">
          {t('Export, import, and clear workout and body measurement data. All data is stored locally in your browser only.')}
        </CardDescription>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <p className="font-medium text-slate-900 dark:text-white mb-1">{t('Workouts Logged')}</p>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{stats.workouts}</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <p className="font-medium text-slate-900 dark:text-white mb-1">{t('Body Measurements')}</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.measurements}</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <p className="font-medium text-slate-900 dark:text-white mb-1">{t('Total Volume')}</p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.totalVolume.toLocaleString()}</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <p className="font-medium text-slate-900 dark:text-white mb-1">{t('Total Sets')}</p>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{stats.totalSets.toLocaleString()}</p>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
          <h4 className="font-medium text-slate-900 dark:text-white mb-4">
            {t('Backup & Restore')}
          </h4>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Button onClick={handleExport} disabled={exporting} className="flex-1">
              {exporting ? t('Exporting...') : `📤 ${t('Export Data (JSON)')}`}
            </Button>
            <div className="flex-1 flex gap-2">
              <Input
                type="file"
                accept=".json"
                onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                className="flex-1"
                label=""
              />
              <Button onClick={handleImport} disabled={importing || !importFile} variant="secondary">
                {importing ? t('Importing...') : t('Import')}
              </Button>
            </div>
          </div>
          {importError && (
            <p className="text-red-500 text-sm mb-4" role="alert">{importError}</p>
          )}
        </div>

        {/* Body Measurements Entry */}
        <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
          <h4 className="font-medium text-slate-900 dark:text-white mb-4">{t('Log Body Measurement')}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <Input
              type="number"
              step="0.1"
              min="0"
              placeholder={t('Weight ({unit})', { unit: userData.unit })}
              value={measurement.weight}
              onChange={(e) => setMeasurement({ ...measurement, weight: e.target.value })}
              disabled={savingMeasurement}
            />
            <Input
              type="number"
              step="0.1"
              min="0"
              placeholder={t('Waist (cm)')}
              value={measurement.waist}
              onChange={(e) => setMeasurement({ ...measurement, waist: e.target.value })}
              disabled={savingMeasurement}
            />
            <Input
              type="number"
              step="0.1"
              min="0"
              max="100"
              placeholder={t('Body Fat %')}
              value={measurement.bodyFat}
              onChange={(e) => setMeasurement({ ...measurement, bodyFat: e.target.value })}
              disabled={savingMeasurement}
            />
          </div>
          <Button onClick={handleSaveMeasurement} disabled={savingMeasurement} className="w-full sm:w-auto">
            {savingMeasurement ? t('Saving...') : t('Save Measurement')}
          </Button>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
          <h4 className="font-medium text-slate-900 dark:text-white mb-4 text-red-600">
            {t('Clear All Data')}
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            {t('This action cannot be undone. It will delete all workout history, body measurements, and settings.')}
          </p>
          <Button
            variant="danger"
            onClick={() => setShowClearConfirm(true)}
            disabled={clearing}
          >
            🗑️ {t('Clear All Data')}
          </Button>
        </div>
      </Card>

      {/* About */}
      <Card variant="outlined" padding="md">
        <CardTitle className="mb-4">{t('About GymNut')}</CardTitle>
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <p>
            <strong>{t('Version:')}</strong> 1.0.0 (MVP)
          </p>
          <p>
            <strong>{t('Exercise Data:')}</strong> {t('Curated from trusted sources')}
          </p>
          <p>
            <strong>{t('Calorie Calculation:')}</strong> {t('Estimated using MET values, not actual')}
          </p>
          <p>
            <strong>{t('Privacy:')}</strong> {t('Data stays in your browser only, no server')}
          </p>
          <p className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            {t('GymNut is an offline-first workout tracker built for those who want to systematically track muscle-building progress.')}
          </p>
        </div>
      </Card>

      {/* Clear Confirm Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowClearConfirm(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {t('Confirm Clear Data')}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {t('Are you sure you want to delete all data? This action cannot be undone.')}
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowClearConfirm(false)}>
                {t('Cancel')}
              </Button>
              <Button variant="danger" onClick={handleClearAll} disabled={clearing}>
                {clearing ? t('Clearing...') : t('Clear Data')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
