# 🗑️ Clear Data Guide

## How to Clear Stored Documents & Assignments

Since data is stored in localStorage (browser), you need to clear it from the browser console.

---

## 🚀 Quick Clear (Recommended)

### Open Browser Console:
1. Open http://localhost:3000
2. Press **F12** (or right-click → Inspect)
3. Go to **Console** tab

### Run This Command:
```javascript
localStorage.removeItem('medlearn_documents'); 
localStorage.removeItem('medlearn_assignments'); 
location.reload();
```

**Done!** All documents and assignments cleared.

---

## 📝 Individual Clear Commands

### Clear Only Documents:
```javascript
localStorage.removeItem('medlearn_documents');
location.reload();
```

### Clear Only Assignments:
```javascript
localStorage.removeItem('medlearn_assignments');
location.reload();
```

### Clear Everything (All localStorage):
```javascript
localStorage.clear();
location.reload();
```

---

## 🔍 Inspect Current Data

### View Documents:
```javascript
JSON.parse(localStorage.getItem('medlearn_documents'))
```

### View Assignments:
```javascript
JSON.parse(localStorage.getItem('medlearn_assignments'))
```

### Count Items:
```javascript
const docs = JSON.parse(localStorage.getItem('medlearn_documents')) || [];
const assigns = JSON.parse(localStorage.getItem('medlearn_assignments')) || [];
console.log('Documents:', docs.length);
console.log('Assignments:', assigns.length);
```

---

## 🎯 What Gets Cleared

### Documents Storage (`medlearn_documents`):
- Uploaded PDF documents
- Converted markdown content
- Document metadata (title, pages, author)
- Created by manager

### Assignments Storage (`medlearn_assignments`):
- Document assignments to staff
- Pass thresholds
- Deadlines
- Completion status
- Comprehension results
- Transcriptions

---

## ⚠️ Important Notes

1. **localStorage is per-browser**: Clearing in Chrome doesn't affect Firefox
2. **No backend storage**: Data only exists in browser
3. **No undo**: Once cleared, data is gone
4. **No sync**: Each browser/device has separate storage

---

## 🔄 Alternative: Browser DevTools

### Using Application Tab:
1. Open DevTools (F12)
2. Go to **Application** tab
3. Expand **Local Storage** on left
4. Click on **http://localhost:3000**
5. Right-click → **Clear**
6. Or delete specific keys: `medlearn_documents`, `medlearn_assignments`
7. Refresh page

---

## 🧪 Test After Clearing

1. **Manager Portal**: Should show no documents in "Assign Document" dropdown
2. **Staff Portal**: Should show "No Assignments Yet"
3. **Upload Fresh**: Upload new PDF and assign to test

---

## 💡 Quick Copy-Paste Commands

**Clear All Data:**
```javascript
localStorage.removeItem('medlearn_documents'); localStorage.removeItem('medlearn_assignments'); location.reload();
```

**Clear & Confirm:**
```javascript
localStorage.removeItem('medlearn_documents'); 
localStorage.removeItem('medlearn_assignments'); 
console.log('✅ Cleared!'); 
location.reload();
```

---

## 🎯 When to Clear

- **Before fresh testing**: Start with clean slate
- **After bugs**: Reset corrupted data
- **Demo setup**: Clear old test data
- **Development**: Reset between test runs

---

**Ready to clear and start fresh!** 🧹
