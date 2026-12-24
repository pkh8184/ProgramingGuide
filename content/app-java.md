# 안드로이드 기능 직접 부르기
> Unity에 없는 휴대폰 기능을 C#에서 실행한다.

## 뜻

안드로이드 기능은 Java로 만들어져 있다. Unity는 **C#에서 Java를 실행하는 클래스**를 제공한다.

| 클래스 | 다루는 것 | 비슷한 C# |
|---|---|---|
| `AndroidJavaClass` | Java 클래스 | `Mathf.Max`처럼 클래스 이름으로 실행 |
| `AndroidJavaObject` | Java 객체 | `body.AddForce`처럼 변수로 실행 |
| `AndroidJavaProxy` | Java가 C#을 부르는 통로 | 이벤트 |
| `AndroidApplication` | 지금 실행 중인 앱 | |
| `AndroidJNI` | 가장 낮은 단계의 연결 | 위의 것들이 대신 처리한다 |

## 언제 쓰는가

1. Unity에 있는지 찾는다. 있으면 그것을 쓴다. 예: `Handheld.Vibrate`
2. 공식 패키지나 플러그인이 있는지 찾는다. 예: 알림, 결제
3. 둘 다 없을 때 직접 부른다. 예: 짧은 안내, 공유 창

## 형식

```text
클래스의 값 읽기      클래스.GetStatic<자료형>("이름")
클래스의 함수 실행    클래스.CallStatic<결과>("함수", 넣을 값)
객체 만들기           new AndroidJavaObject("패키지.클래스", 넣을 값)
객체의 함수 실행      객체.Call<결과>("함수", 넣을 값)
결과가 없을 때        객체.Call("함수", 넣을 값)
```

## 예제 1: 휴대폰 정보 읽기

```csharp file
using UnityEngine;

public class DeviceInfo : MonoBehaviour
{
    private void Start()
    {
#if UNITY_ANDROID && !UNITY_EDITOR
        using AndroidJavaClass build = new AndroidJavaClass("android.os.Build");
        using AndroidJavaClass version = new AndroidJavaClass("android.os.Build$VERSION");
        Debug.Log(build.GetStatic<string>("MODEL"));
        Debug.Log(version.GetStatic<int>("SDK_INT"));
#endif
    }
}
```

- 클래스 안의 클래스는 `.` 대신 `$`로 잇는다. `Build$VERSION`
- 앞의 `using`은 다 쓴 Java 객체를 자동으로 정리한다.

## 예제 2: 짧은 안내 띄우기

```csharp file
using UnityEngine;
using UnityEngine.Android;

public class ToastExample : MonoBehaviour
{
    public void Show(string message)
    {
#if UNITY_ANDROID && !UNITY_EDITOR
        AndroidApplication.InvokeOnUIThread(() =>
        {
            using AndroidJavaClass toast = new AndroidJavaClass("android.widget.Toast");
            using AndroidJavaObject box = toast.CallStatic<AndroidJavaObject>(
                "makeText", AndroidApplication.currentActivity, message, 0);
            box.Call("show");
        });
#else
        Debug.Log(message);
#endif
    }
}
```

화면에 보이는 안드로이드 기능은 **안드로이드의 UI 스레드**에서 실행해야 한다. `InvokeOnUIThread`가 그 일을 한다.

## 예제 3: 공유 창 열기

```csharp file
using UnityEngine;
using UnityEngine.Android;

public class ShareExample : MonoBehaviour
{
    public void Share(string message)
    {
#if UNITY_ANDROID && !UNITY_EDITOR
        using AndroidJavaClass intentClass = new AndroidJavaClass("android.content.Intent");
        using AndroidJavaObject intent = new AndroidJavaObject("android.content.Intent", "android.intent.action.SEND");
        intent.Call<AndroidJavaObject>("setType", "text/plain");
        intent.Call<AndroidJavaObject>("putExtra", "android.intent.extra.TEXT", message);

        using AndroidJavaObject chooser = intentClass.CallStatic<AndroidJavaObject>("createChooser", intent, "공유");
        AndroidApplication.currentActivity.Call("startActivity", chooser);
#endif
    }
}
```

`Intent`는 안드로이드에 "이 일을 해 달라"고 부탁하는 객체다.

## 예제 4: Java에서 결과 받기

안드로이드 확인 창의 버튼을 누르면 C# 함수가 실행된다.

```csharp file
using System;
using UnityEngine;
using UnityEngine.Android;

public class DialogClick : AndroidJavaProxy
{
    private readonly Action action;

    public DialogClick(Action action) : base("android.content.DialogInterface$OnClickListener")
    {
        this.action = action;
    }

    // Java가 부르는 함수라서 소문자로 시작한다
    public void onClick(AndroidJavaObject dialog, int which)
    {
        AndroidApplication.InvokeOnUnityMainThread(action);
    }
}

public class DialogExample : MonoBehaviour
{
    public void Ask()
    {
#if UNITY_ANDROID && !UNITY_EDITOR
        AndroidApplication.InvokeOnUIThread(() =>
        {
            using AndroidJavaObject builder = new AndroidJavaObject(
                "android.app.AlertDialog$Builder", AndroidApplication.currentActivity);
            builder.Call<AndroidJavaObject>("setMessage", "게임을 끝낼까요?");
            builder.Call<AndroidJavaObject>("setPositiveButton", "종료", new DialogClick(Application.Quit));
            builder.Call<AndroidJavaObject>("show");
        });
#endif
    }
}
```

`InvokeOnUnityMainThread`로 Unity 쪽에 돌아온 뒤에 게임오브젝트를 다룬다. 다른 스레드에서 만지면 오류가 난다.

## 내가 만든 Java 쓰기

`Assets/Plugins/Android/Hello.java`로 저장하면 앱에 함께 들어간다.

```text
package com.example.game;

public class Hello {
    public static int add(int a, int b) {
        return a + b;
    }
}
```

```csharp file
using UnityEngine;

public class HelloJava : MonoBehaviour
{
    private void Start()
    {
#if UNITY_ANDROID && !UNITY_EDITOR
        using AndroidJavaClass hello = new AndroidJavaClass("com.example.game.Hello");
        Debug.Log(hello.CallStatic<int>("add", 3, 4));   // 7
#endif
    }
}
```

## 주의할 점

- 이 코드는 **휴대폰에서만** 동작한다. 편집기에서는 실행되지 않게 `#if`로 감싼다.
- 이름이 글자라서 틀려도 컴파일 오류가 나지 않는다. 휴대폰에서 `AndroidJavaException`이 난다.
- 느린 편이다. `Update`에서 부르지 않는다.
- Minify를 켜면 쓰지 않는 Java 코드로 보고 지울 수 있다. 직접 만든 클래스는 ProGuard 파일에 남기도록 적는다.

## 관련 페이지

[휴대폰에서 측정하기](perf-measure.html), [권한과 휴대폰 기능](app-device.html), [앱과 성능 사전](dict-app.html)
