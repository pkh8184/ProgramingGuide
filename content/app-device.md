# 권한과 휴대폰 기능
> 진동, 링크, 권한 요청, 알림을 쓴다.

## 한눈에 보기

| 기능 | 코드 | 권한 요청 |
|---|---|---|
| 진동 | `Handheld.Vibrate()` | 필요 없음 |
| 링크 열기 | `Application.OpenURL` | 필요 없음 |
| 인터넷 확인 | `Application.internetReachability` | 필요 없음 |
| 카메라, 마이크, 위치 | `Permission` | 필요 |
| 알림 | Mobile Notifications 패키지 | 안드로이드 13부터 필요 |

## 진동

```csharp file
using UnityEngine;

public class VibrateExample : MonoBehaviour
{
    private const string Key = "Vibration";

    public void Hit()
    {
        if (PlayerPrefs.GetInt(Key, 1) == 0)
        {
            return;   // 설정에서 껐다
        }
#if UNITY_ANDROID && !UNITY_EDITOR
        Handheld.Vibrate();
#endif
    }

    public void SetVibration(bool isOn)
    {
        PlayerPrefs.SetInt(Key, isOn ? 1 : 0);
    }
}
```

`Handheld.Vibrate`는 길이와 세기를 정할 수 없다. 정하려면 [안드로이드 기능 직접 부르기](app-java.html)를 쓴다.

## 링크 열기

```csharp file
using UnityEngine;

public class LinkExample : MonoBehaviour
{
    public void OpenStore()
    {
        Application.OpenURL("market://details?id=" + Application.identifier);
    }

    public void OpenPolicy()
    {
        Application.OpenURL("https://example.com/privacy");
    }
}
```

`market://`는 Google Play 앱을 연다. `Application.identifier`는 내 앱의 Package Name이다.

## 인터넷 확인

```csharp
if (Application.internetReachability == NetworkReachability.NotReachable)
{
    Debug.Log("인터넷이 꺼져 있음");
}
```

연결할 수 있는 상태인지만 알려 준다. 실제로 되는지는 서버의 응답으로 확인한다.

## 권한 요청

```csharp file
using UnityEngine;
using UnityEngine.Android;

public class PermissionExample : MonoBehaviour
{
    // 마이크 버튼을 눌렀을 때 실행한다
    public void UseMicrophone()
    {
        if (Permission.HasUserAuthorizedPermission(Permission.Microphone))
        {
            Begin(Permission.Microphone);
            return;
        }

        PermissionCallbacks callbacks = new PermissionCallbacks();
        callbacks.PermissionGranted += Begin;
        callbacks.PermissionDenied += Refuse;
        Permission.RequestUserPermission(Permission.Microphone, callbacks);
    }

    private void Begin(string permission)
    {
        Debug.Log("녹음 시작");
    }

    private void Refuse(string permission)
    {
        Debug.Log("권한 없이 할 수 있는 화면을 보여 준다");
    }
}
```

| 규칙 | 이유 |
|---|---|
| 필요한 순간에 묻는다 | 시작하자마자 물으면 거절하기 쉽다 |
| 이유를 먼저 알려 준다 | 왜 필요한지 알아야 허용한다 |
| 거절해도 게임이 되게 한다 | 두 번 거절하면 다시 묻는 창이 뜨지 않는다 |
| 꼭 필요한 것만 쓴다 | 스토어 심사에서 이유를 묻는다 |

## 알림

1. **Window > Package Manager > Unity Registry**에서 **Mobile Notifications**를 설치한다.
2. 채널을 만든다. 안드로이드 8부터 알림은 채널에 속해야 한다.
3. 보낼 시간을 정해 예약한다.

아래는 패키지를 설치해야 컴파일된다. 이 가이드의 자동 검사에는 포함되지 않았으므로, 오류가 나면 설치한 버전의 문서를 확인한다.

```text
using System;
using Unity.Notifications.Android;
using UnityEngine;

public class NoticeExample : MonoBehaviour
{
    private void Start()
    {
        AndroidNotificationChannel channel = new AndroidNotificationChannel
        {
            Id = "reward",
            Name = "보상 알림",
            Importance = Importance.Default,
            Description = "보상이 준비되면 알려 준다"
        };
        AndroidNotificationCenter.RegisterNotificationChannel(channel);
    }

    public void Reserve()
    {
        AndroidNotification notice = new AndroidNotification
        {
            Title = "보상 도착",
            Text = "쌓인 골드를 받으세요",
            FireTime = DateTime.Now.AddHours(8)
        };
        AndroidNotificationCenter.SendNotification(notice, "reward");
    }
}
```

안드로이드 13부터는 `android.permission.POST_NOTIFICATIONS` 권한도 요청해야 한다. 위의 권한 코드에서 권한 이름만 바꾼다.

## 관련 페이지

[안드로이드 기능 직접 부르기](app-java.html), [앱의 상태](app-state.html), [출시 준비](app-release.html)
