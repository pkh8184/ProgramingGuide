# 앱과 성능 사전
> 휴대폰 앱을 만들고 성능을 다룰 때 쓰는 이름.

## 터치

### Pointer.current {\bPointer\.current\b}
지금 쓰는 마우스나 터치. 둘 중 무엇이든 같은 코드로 다룬다. 없으면 `null`이다.

### press {\.press\b}
눌렀는지 확인하는 부분. 뒤에 `wasPressedThisFrame` 등을 붙인다.

### wasReleasedThisFrame {\.wasReleasedThisFrame\b}
뗀 순간 한 번만 참이다.

### Touchscreen.current {\bTouchscreen\.current\b}
휴대폰의 터치 화면. 컴퓨터에서는 보통 `null`이다.

```csharp
if (Touchscreen.current != null)
{
    Vector2 point = Touchscreen.current.primaryTouch.position.ReadValue();
}
```

### primaryTouch {\.primaryTouch\b}
첫 번째로 댄 손가락.

```csharp
bool isTouching = Touchscreen.current != null && Touchscreen.current.primaryTouch.press.isPressed;
```

### EnhancedTouchSupport {\bEnhancedTouchSupport\b}
손가락을 하나씩 다루는 기능. `Enable`로 켜야 쓸 수 있다.

### Touch {\bTouch\b}
손가락 하나의 정보. 위치와 움직인 거리가 들어 있다.

### activeTouches {\.activeTouches\b}
지금 화면에 닿아 있는 손가락의 묶음.

### screenPosition {\.screenPosition\b}
화면에서 손가락의 위치(픽셀).

### EventSystem {\bEventSystem\b}
UI의 누르기와 끌기를 처리하는 컴포넌트. `EventSystem.current`는 지금 쓰는 것이다.

### current (EventSystem) {(?<=EventSystem)\.current\b}
지금 쓰는 EventSystem.

### IsPointerOverGameObject {\.IsPointerOverGameObject\(}
마우스나 손가락이 UI 위에 있는지 여부.

## 화면

### orthographicSize {\.orthographicSize\b}
2D 카메라가 보여 주는 세로 길이의 절반. 작을수록 확대된다.

### aspect {\.aspect\b}
화면의 가로를 세로로 나눈 값.

### Screen.orientation {\bScreen\.orientation\b}
화면 방향. 실행 중에 바꿀 때 쓴다.

```csharp
Screen.orientation = ScreenOrientation.Portrait;
```

### ScreenOrientation {\bScreenOrientation\.\w+}
화면 방향의 목록. `Portrait`는 세로, `LandscapeLeft`는 가로, `AutoRotation`은 자동이다.

```csharp
Screen.orientation = ScreenOrientation.LandscapeLeft;
```

### Screen.sleepTimeout {\bScreen\.sleepTimeout\b}
만지지 않을 때 화면이 꺼지기까지의 설정.

### SleepTimeout {\bSleepTimeout\.(NeverSleep|SystemSetting)\b}
`NeverSleep`은 꺼지지 않음, `SystemSetting`은 휴대폰 설정대로.

## 앱과 휴대폰

### Handheld.Vibrate {\bHandheld\.Vibrate\b}
휴대폰을 한 번 진동시킨다. 길이는 정할 수 없다.

### Application.OpenURL {\bApplication\.OpenURL\b}
인터넷 주소나 다른 앱을 연다.

### Application.identifier {\bApplication\.identifier\b}
내 앱의 Package Name.

### Application.internetReachability {\bApplication\.internetReachability\b}
인터넷에 연결할 수 있는 상태인지 여부.

### NetworkReachability.NotReachable {\bNetworkReachability\.NotReachable\b}
연결할 수 없는 상태.

### Permission {\bPermission\b(?!\.(Has|Request))}
안드로이드 권한. `Permission.Microphone`처럼 권한의 이름도 들어 있다.

### Microphone {\.Microphone\b}
마이크 권한의 이름.

### HasUserAuthorizedPermission {\bPermission\.HasUserAuthorizedPermission\b}
사용자가 그 권한을 이미 허용했는지 확인한다.

### RequestUserPermission {\bPermission\.RequestUserPermission\b}
권한을 허용할지 묻는 창을 띄운다.

### PermissionCallbacks {\bPermissionCallbacks\b}
사용자가 고른 결과를 받는 객체.

### PermissionGranted, PermissionDenied {\.Permission(Granted|Denied)\b}
허용했을 때, 거절했을 때 실행할 함수를 등록한다.

### UNITY_ANDROID, UNITY_EDITOR {\bUNITY_(ANDROID|EDITOR)\b}
`#if`에 쓰는 이름. 안드로이드용일 때, Unity 편집기일 때 켜진다.

### elif, endif {\b(elif|endif)\b}
`#if`의 다른 조건과 끝. `#if`를 쓰면 반드시 `#endif`로 닫는다.

## 시각

### DateTime {\bDateTime\b(?!\.Now)}
날짜와 시각을 담는 자료형.

### UtcNow {\.UtcNow\b}
세계 공통 기준의 지금 시각. 나라나 시간대가 바뀌어도 어긋나지 않는다.

### now.Date {\.Date\b}
시각을 버리고 날짜만 남긴다. 같은 날인지 비교할 때 쓴다.

### Days {\.Days\b}
두 날짜의 차이를 며칠인지로 구한다. 소수점 아래는 버린다.

### DateTimeKind.Utc {\bDateTimeKind\.Utc\b}
이 시각이 세계 공통 시각이라고 표시한다.

### Ticks {\.Ticks\b}
시각을 큰 정수로 나타낸 값. 저장할 때 쓴다.

### TimeSpan {\bTimeSpan\b}
두 시각의 차이.

### TotalMinutes, TotalSeconds {\.Total(Minutes|Seconds)\b}
시각의 차이를 분, 초로 나타낸 값.

### long.TryParse {\blong\.TryParse\b}
글자를 큰 정수로 바꾼다. 실패하면 `false`다.

### double.Parse, TryParse {\bdouble\.(Try)?Parse\b}
글자를 아주 큰 소수로 바꾼다.

```csharp given string:saved
double.TryParse(saved, out double gold);
```

### Minutes, Hours {\.(Minutes|Hours)\b}
시각의 차이에서 분 자리, 시 자리만 읽은 값. 2시간 30분의 `Minutes`는 30이다.

### Year, Month, Day {\.(Year|Month|Day)\b}
날짜에서 연, 월, 일을 숫자로 꺼낸다.

### AddMinutes, AddHours, AddDays {\.Add(Minutes|Hours|Days)\(}
시각에 분, 시간, 날을 더한 **새 시각**을 돌려준다. 원래 시각은 그대로다.

## Java 연결

### AndroidJavaClass {\bAndroidJavaClass\b}
Java 클래스를 C#에서 쓰게 한다.

### AndroidJavaObject {\bAndroidJavaObject\b}
Java 객체를 C#에서 쓰게 한다.

### AndroidJavaProxy {\bAndroidJavaProxy\b}
Java가 C# 함수를 부를 수 있게 하는 클래스. 물려받아 쓴다.

### AndroidApplication.currentActivity {\bAndroidApplication\.currentActivity\b}
지금 화면을 맡은 안드로이드 객체. 많은 기능이 이것을 필요로 한다.

### InvokeOnUIThread {\bAndroidApplication\.InvokeOnUIThread\b}
안드로이드의 화면 담당 스레드에서 실행한다.

### InvokeOnUnityMainThread {\bAndroidApplication\.InvokeOnUnityMainThread\b}
Unity의 기본 스레드로 돌아와 실행한다.

### GetStatic {\.GetStatic<}
Java 클래스의 값을 읽는다. `< >`에 결과의 자료형을 넣는다.

### Call {\.Call\b}
Java 객체의 함수를 실행한다. 첫 번째 값은 함수 이름이다.

### CallStatic {\.CallStatic\b}
Java 클래스의 함수를 객체 없이 실행한다.

## 프레임과 측정

### Application.targetFrameRate {\bApplication\.targetFrameRate\b}
목표로 하는 초당 프레임 수.

### OnDemandRendering.renderFrameInterval {\bOnDemandRendering\.renderFrameInterval\b}
몇 프레임마다 한 번 그릴지 정한다. 1이면 매번 그린다.

### Profiler.BeginSample, EndSample {\bProfiler\.(Begin|End)Sample\b}
이 사이의 코드를 Profiler에 이름을 붙여 보여 준다.

### Profiler.GetTotalAllocatedMemoryLong {\bProfiler\.GetTotalAllocatedMemoryLong\b}
Unity가 지금 쓰는 메모리의 바이트 수. 정확한 용도별 값은 Memory Profiler로 본다.

### Resources.UnloadUnusedAssets {\bResources\.UnloadUnusedAssets\b}
아무도 쓰지 않는 그림과 소리를 메모리에서 내린다. 느리므로 로딩 중에만 쓴다.

### ContactFilter2D {\bContactFilter2D\b}
충돌을 찾을 때 Layer 같은 조건을 담는다. Inspector에서 정할 수 있다.

### SpriteAtlas {\bSpriteAtlas\b}
여러 그림을 한 장에 모은 파일.

### GetSprite {\.GetSprite\(}
아틀라스에서 이름으로 그림을 꺼낸다.

### QualitySettings.vSyncCount {\bQualitySettings\.vSyncCount\b}
화면이 바뀌는 주기에 프레임을 맞출지 정한다. `0`이면 맞추지 않고 `targetFrameRate`를 따른다.

## 많은 계산

### NativeArray {\bNativeArray<}
Job과 주고받는 배열. 다 쓰면 `Dispose`로 치운다.

### Allocator {\bAllocator\.(Temp|TempJob|Persistent)\b}
배열을 얼마나 오래 쓸지 정한다.

### IJobParallelFor {\bIJobParallelFor\b}
여러 코어가 나누어 처리하는 Job의 약속. `Execute` 함수를 만들어야 한다.

### Execute {\bExecute\(}
Job이 실제로 하는 일. `index`번째 하나를 처리한다.

### BurstCompile {\bBurstCompile\b}
Job을 빠른 기계어로 바꾸는 설정.

### ReadOnly {\[ReadOnly\]}
Job에서 읽기만 하는 배열이라고 표시한다. 여러 Job이 함께 읽을 수 있다.

### Schedule {\.Schedule\(}
Job을 맡긴다. 넣는 값은 전체 개수와 한 번에 묶을 개수다.

### JobHandle {\bJobHandle\b}
맡긴 Job을 가리키는 값. 끝났는지 확인하고 기다릴 때 쓴다.

### Complete {\.Complete\(}
Job이 끝날 때까지 기다린다.

### Dispose {\.Dispose\(}
다 쓴 메모리를 직접 치운다.
