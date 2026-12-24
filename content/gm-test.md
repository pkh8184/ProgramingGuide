# 시험하기와 버그 찾기
> 출시하기 전에 문제를 찾고 기록하는 방법을 정한다.

## 시험용 키 만들기

매번 처음부터 하지 않고 원하는 상황으로 바로 간다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.SceneManagement;

public class TestKeys : MonoBehaviour
{
#if UNITY_EDITOR
    private void Update()
    {
        if (Keyboard.current.rKey.wasPressedThisFrame)
        {
            SceneManager.LoadScene(SceneManager.GetActiveScene().name);
        }
        if (Keyboard.current.tKey.wasPressedThisFrame)
        {
            Time.timeScale = Time.timeScale > 1f ? 1f : 5f;    // 5배 빠르게
        }
        if (Keyboard.current.pKey.wasPressedThisFrame)
        {
            PlayerPrefs.DeleteAll();
            Debug.Log("저장 기록을 지웠다");
        }
    }
#endif
}
```

`#if UNITY_EDITOR` 안의 코드는 앱에 들어가지 않는다. 다른 사람이 실수로 누를 일이 없다.

## 일부러 이상하게 하기

| 해 볼 것 | 자주 나오는 문제 |
|---|---|
| 버튼을 빠르게 연타한다 | 두 번 구매, 창이 두 번 열림 |
| 죽는 순간에 아이템을 얻는다 | 끝난 뒤 점수가 오른다 |
| 일시정지하고 다시 시작한다 | 게임이 멈춘 채 시작한다 |
| 앱을 내렸다가 10분 뒤 돌아온다 | 소리가 안 나거나 시간이 튄다 |
| 처음 설치한 상태로 켠다 | 저장 기록이 없어 오류가 난다 |
| 가로로 긴 휴대폰에서 켠다 | 버튼이 잘린다 |

## 버그 적는 양식

```text
제목: 다시 시작하면 적이 움직이지 않는다
하는 방법:
  1. 게임 중 Esc를 누른다
  2. 다시 시작을 누른다
원래 되어야 할 것: 적이 움직인다
실제: 적이 멈춰 있다
얼마나 자주: 항상
Console 오류: 없음
```

다시 일으키는 방법을 적을 수 있으면 절반은 해결한 것이다. [문제 해결 규칙](rule-debug.html)으로 원인을 찾는다.

## 무엇부터 고칠까

| 순서 | 종류 |
|---|---|
| 1 | 앱이 꺼진다, 저장이 사라진다 |
| 2 | 게임을 계속할 수 없다 |
| 3 | 자주 보이는 불편 |
| 4 | 드물거나 보기에만 어색하다 |

## 다른 사람에게 시켜 보기

1. 조작 방법을 말하지 않는다. 무엇을 하는지만 본다.
2. 멈칫한 곳과 여러 번 죽은 곳을 적는다.
3. 끝난 뒤 "무엇이 재미있었나"보다 "어디서 헷갈렸나"를 묻는다.
4. 세 사람이 같은 곳에서 막히면 고친다.

## 확인

- [ ] 처음 설치한 상태로 한 번 끝까지 했다.
- [ ] 실제 휴대폰에서 10분 이상 했다.
- [ ] Console에 빨간 오류가 하나도 없다.

## 주의할 점

- `P`를 누르면 내 저장 기록이 모두 지워진다. 필요하면 먼저 옮겨 둔다.
- 고친 뒤에는 고친 곳만 보지 않고 처음부터 한 번 더 한다.
