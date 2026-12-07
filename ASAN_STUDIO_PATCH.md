# Asan Studio v2 Integration Patch (AsanStarter v1.0.0)

After pushing the contents of `asan-starter/` to `https://github.com/arashashrafii/asan-theme-atelier`, enabling **Template repository** in GitHub Settings, and publishing Release `v1.0.0` with `asan-starter-1.0.0.zip` (SHA-256: `9fc5f32b40909b9f85e560b62b58c4c28cd1f19e1a8e1090a508ca99f3b28027`), apply the following updates in `arashashrafii/asan-studio-v2`:

## 1. `scripts/prepare-theme-assets.sh`
```bash
mkdir -p "$assets/themes" "$themes/asan-starter" "$themes/corporate"
bundle="$assets/themes/asan-starter-1.0.0.zip"
if [[ ! -f "$bundle" ]]; then
  curl -fsSL "$owner/asan-theme-atelier/releases/download/v1.0.0/asan-starter-1.0.0.zip" -o "$scratch/asan-starter.zip"
  bundle="$scratch/asan-starter.zip"
fi
printf '%s  %s\n' 9fc5f32b40909b9f85e560b62b58c4c28cd1f19e1a8e1090a508ca99f3b28027 "$bundle" | shasum -a 256 -c -
if [[ "$bundle" == "$scratch/asan-starter.zip" ]]; then
  cp "$bundle" "$assets/themes/asan-starter-1.0.0.zip"
fi
unzip -oq "$bundle" -d "$themes/asan-starter"
```

## 2. `apps/site/templates.go`
```go
// Templates exposes the default AsanStarter theme root for backwards compatibility.
var Templates fs.FS

func init() {
	sub, err := fs.Sub(Themes, "themes/asan-starter")
	if err == nil {
		Templates = sub
	}
}
```

## 3. `apps/server_go/engine/localhugo/themes.go`
- Set `const DefaultThemeID = "asan-starter"`
- In `ResolveTheme(themeID string)`, map legacy `"atelier"` to `DefaultThemeID` (`"asan-starter"`) so existing sites saved with `"atelier"` continue building without breaking.

## 4. `apps/admin_flutter/lib/models/theme_config.dart`
- Replace `bundledAtelierTheme` (or alias `bundledAtelierTheme = bundledAsanStarterTheme`) with:
```dart
const bundledAsanStarterTheme = InstalledTheme(
  id: 'asan-starter',
  name: 'AsanStarter',
  version: '1.0.0',
  categories: ['starter', 'portfolio'],
  description: 'قالب پیش‌فرض و Starter رسمی Asan Studio با ساختار استاندارد Hugo و فونت‌های آفلاین',
  tokens: {
    'background': '#f5f2eb',
    'foreground': '#272b27',
    'accent': '#9b4937',
  },
);
```
