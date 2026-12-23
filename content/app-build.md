# 안드로이드 빌드
> 게임을 휴대폰에서 실행하는 앱 파일로 만든다.

## 준비

1. Unity Hub **Installs**에서 버전 옆 톱니 > **Add modules**를 누른다.
2. **Android Build Support**와 아래의 **OpenJDK**, **Android SDK & NDK Tools**를 모두 고른다.
3. Unity에서 **File > Build Profiles > Android > Switch Platform**을 누른다.

## 휴대폰 연결

1. 휴대폰 **설정 > 휴대전화 정보 > 소프트웨어 정보**에서 **빌드번호를 7번** 누른다. (삼성 기준)
2. 설정에 생긴 **개발자 옵션**에서 **USB 디버깅**을 켠다.
3. USB로 연결하고 휴대폰에 뜨는 허용 창을 누른다.
4. Build Profiles의 **Run Device**에서 휴대폰을 고르고 **Build And Run**을 누른다.

## 앱 설정

**Edit > Project Settings > Player**에서 정한다.

| 항목 | 넣을 것 | 나중에 바꾸기 |
|---|---|---|
| Company Name, Product Name | 만든 사람, 앱 이름 | 가능 |
| Package Name | `com.이름.게임` 형식의 영어 | 출시하면 **불가능** |
| Version | 사용자에게 보이는 버전. `1.0.1` | 가능 |
| Bundle Version Code | 올릴 때마다 1씩 키우는 정수 | 커지기만 한다 |
| Minimum API Level | 지원할 가장 낮은 안드로이드 | 가능 |
| Target API Level | 스토어가 요구하는 버전 이상 | 가능 |
| Scripting Backend | `IL2CPP` | 가능 |
| Target Architectures | `ARM64` 켜기 | 가능 |

## APK와 AAB

| | APK | AAB |
|---|---|---|
| 쓰는 곳 | 내 휴대폰에서 바로 설치 | Google Play에 등록 |
| 만드는 법 | 기본값 | Build Profiles에서 **Build App Bundle** 켜기 |
| 바로 설치 | 가능 | 불가능 |

## Mono와 IL2CPP

| | Mono | IL2CPP |
|---|---|---|
| 빌드 시간 | 짧다 | 길다 |
| 실행 속도 | 보통 | 빠르다 |
| 64비트(ARM64) | 불가능 | 가능. 스토어 등록에 필요하다 |

## 서명 키

앱이 내 것임을 증명하는 파일이다. **Player > Publishing Settings > Keystore Manager**에서 만든다.

- 키 파일과 비밀번호를 서로 다른 곳에 백업한다.
- Git에 올리지 않는다. 다른 사람이 내 이름으로 앱을 만들 수 있다.
- 잃어버리면 업데이트가 막힐 수 있다. Play 앱 서명을 쓰면 업로드 키를 다시 신청할 수 있다.

## 플랫폼마다 다른 코드

`#if`를 쓰면 정한 플랫폼에서만 그 코드가 들어간다.

```csharp file
using UnityEngine;

public class PlatformExample : MonoBehaviour
{
    private void Start()
    {
#if UNITY_EDITOR
        Debug.Log("Unity 편집기");
#elif UNITY_ANDROID
        Debug.Log("안드로이드 휴대폰");
#else
        Debug.Log("그 밖의 기기");
#endif
    }
}
```

편집기에서도 안드로이드를 골라 두면 `UNITY_ANDROID`가 켜진다. 그래서 `UNITY_EDITOR`를 먼저 확인한다.

## 주의할 점

- 편집기에서 되던 것이 휴대폰에서 안 될 수 있다. 기능을 하나 만들 때마다 휴대폰에서 확인한다.
- 장면 목록에 없는 장면은 앱에 들어가지 않는다.
- 빌드 폴더는 `Assets` 밖에 만든다.

## 관련 페이지

[터치와 화면](app-touch.html), [휴대폰에서 측정하기](perf-measure.html), [출시 준비](app-release.html)
