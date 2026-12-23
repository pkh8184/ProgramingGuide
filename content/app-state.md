# 앱의 상태
> 전화가 오거나 다른 앱으로 갔을 때 저장하고, 뒤로 가기를 처리한다.

## 컴퓨터와 다른 점

휴대폰은 뒤로 내려간 앱을 **알리지 않고 끌 수 있다.** 종료할 때 저장하면 늦는다.

| 상황 | 실행되는 함수 | 할 일 |
|---|---|---|
| 홈 버튼, 전화 | `OnApplicationPause(true)` | **저장** |
| 다시 돌아옴 | `OnApplicationPause(false)` | 지난 시간 계산 |
| 알림 창, 키보드 | `OnApplicationFocus` | 보통 할 일 없음 |
| 목록에서 밀어서 끔 | 없을 수 있다 | 미리 저장해 둔다 |

## 저장과 지난 시간

```csharp file
using System;
using UnityEngine;

public class AppState : MonoBehaviour
{
    private const string LastTimeKey = "LastTime";

    private void Start()
    {
        ShowAwayTime();
    }

    private void OnApplicationPause(bool paused)
    {
        if (paused)
        {
            PlayerPrefs.SetString(LastTimeKey, DateTime.UtcNow.Ticks.ToString());
            PlayerPrefs.Save();
        }
        else
        {
            ShowAwayTime();
        }
    }

    private void ShowAwayTime()
    {
        if (long.TryParse(PlayerPrefs.GetString(LastTimeKey, ""), out long ticks))
        {
            TimeSpan away = DateTime.UtcNow - new DateTime(ticks, DateTimeKind.Utc);
            Debug.Log($"{away.TotalMinutes:F0}분 만에 돌아옴");
        }
    }
}
```

| 부분 | 뜻 |
|---|---|
| `UtcNow` | 세계 공통 시각. 다른 나라로 가도 어긋나지 않는다 |
| `Ticks` | 시각을 큰 정수로 나타낸 값 |
| `TimeSpan` | 두 시각의 차이 |

앱을 켤 때 `Start`와 `OnApplicationPause(false)`가 모두 실행될 수 있다. 보상을 준 뒤에는 시각을 새로 저장한다.

사용자가 휴대폰 시계를 바꾸면 값이 틀려진다. 보상에는 최댓값을 정해 둔다.

## 뒤로 가기

안드로이드의 뒤로 가기는 `escapeKey`로 들어온다. 편집기에서는 Esc로 시험한다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class BackButton : MonoBehaviour
{
    [SerializeField] private GameObject quitPopup;

    private void Update()
    {
        if (Keyboard.current == null || !Keyboard.current.escapeKey.wasPressedThisFrame)
        {
            return;
        }
        quitPopup.SetActive(!quitPopup.activeSelf);
    }

    public void Quit()
    {
        Application.Quit();
    }
}
```

| 화면 | 뒤로 가기를 누르면 |
|---|---|
| 팝업이 열려 있음 | 팝업을 닫는다 |
| 게임 중 | 일시 정지 창을 연다 |
| 시작 화면 | 종료할지 묻는다 |

팝업이 여러 개면 [팝업과 화면 관리](ui-popup.html)의 `PopupManager`를 쓴다.

## 화면이 꺼지지 않게 하기

만지지 않고 지켜보는 게임에서만 쓴다. 배터리를 많이 쓴다.

```csharp
Screen.sleepTimeout = SleepTimeout.NeverSleep;      // 꺼지지 않음
Screen.sleepTimeout = SleepTimeout.SystemSetting;   // 휴대폰 설정대로
```

## 주의할 점

- 앱이 내려가 있는 동안 `Update`와 코루틴은 멈춘다. 지난 시간은 시각의 차이로 계산한다.
- 저장할 것이 많으면 스테이지 완료 같은 순간에도 저장한다. [저장하기](save-data.html)
