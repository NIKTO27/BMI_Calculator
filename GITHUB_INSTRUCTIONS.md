# Инструкция по загрузке на GitHub

## ✅ Важно понимать:

**`node_modules` НЕ должен попадать в Git!** 
- Эта папка содержит тысячи файлов (сотни мегабайт)
- Она уже добавлена в `.gitignore` и будет автоматически игнорироваться
- На другом устройстве модули установятся автоматически командой `npm install`

## 📋 Пошаговая инструкция:

### Шаг 1: Проверьте, что node_modules игнорируется

Откройте терминал (cmd или PowerShell) в папке проекта и выполните:

```bash
cd C:\Users\DIMA\Desktop\bmi\bmi-calculator
git status
```

**Если видите `node_modules` в списке** - значит он не игнорируется. В этом случае:
1. Убедитесь, что в `.gitignore` есть строка `node_modules`
2. Если node_modules уже был добавлен в git ранее, выполните:
   ```bash
   git rm -r --cached node_modules
   ```

**Если НЕ видите `node_modules`** - всё отлично! Продолжайте.

### Шаг 2: Инициализируйте Git (если ещё не сделано)

```bash
git init
```

### Шаг 3: Добавьте файлы (node_modules автоматически пропустится)

```bash
git add .
```

Эта команда добавит только те файлы, которые НЕ в `.gitignore`

### Шаг 4: Создайте первый коммит

```bash
git commit -m "Initial commit: BMI Calculator React app"
```

### Шаг 5: Создайте репозиторий на GitHub

1. Зайдите на https://github.com
2. Нажмите "+" → "New repository"
3. Название: `BMI_Calculator` (или другое)
4. **НЕ ставьте галочки** на "Initialize with README", ".gitignore", "license"
5. Нажмите "Create repository"

### Шаг 6: Подключите удалённый репозиторий

Замените `NIKTO27` на ваш username (у вас уже есть репозиторий `BMI_Calculator`):

```bash
git remote add origin https://github.com/NIKTO27/BMI_Calculator.git
```

Если репозиторий уже подключён, проверьте:
```bash
git remote -v
```

### Шаг 7: Отправьте код на GitHub

```bash
# Проверьте текущую ветку
git branch

# Если ветка называется master, переименуйте в main
git branch -M main

# Отправьте код
git push -u origin main
```

Если ветка называется `master` и вы хотите использовать её:
```bash
git push -u origin master
```

## 🎯 Что будет загружено:

✅ Загрузится:
- Исходный код (src/)
- Конфигурационные файлы (package.json, vite.config.js и т.д.)
- README.md
- .gitignore

❌ НЕ загрузится (благодаря .gitignore):
- node_modules (тысячи файлов)
- dist (собранные файлы)
- Временные файлы

## 💻 На другом устройстве:

После клонирования репозитория просто выполните:

```bash
git clone https://github.com/NIKTO27/BMI_Calculator.git
cd BMI_Calculator
npm install
npm run dev
```

Модули установятся автоматически из `package.json`!

## ❌ Если возникли проблемы:

**Ошибка "src refspec main does not match any":**
- Убедитесь, что создан коммит: `git commit -m "Initial commit"`
- Проверьте ветку: `git branch`

**Ошибка "failed to push":**
- Проверьте, что репозиторий создан на GitHub
- Проверьте правильность URL: `git remote -v`

**node_modules всё ещё загружается:**
- Убедитесь, что `.gitignore` содержит `node_modules`
- Выполните: `git rm -r --cached node_modules`
- Затем: `git add .` и `git commit -m "Remove node_modules"`

