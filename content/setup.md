# 첫 코드 실행하기
> Unity 프로젝트를 만들고, 코드로 문구 하나를 출력한다.

## 프로젝트 만들기

1. Unity Hub를 실행하고 **New project**를 누른다.
2. 위쪽에서 Unity 버전을 **6000.2.7f2**로 고른다.
3. 템플릿은 **Universal 2D**를 고른다. 목록에 없으면 이름에 2D와 URP가 들어간 것을 고른다.
4. 프로젝트 이름을 `CSharpStudy`로 적고 **Create project**를 누른다.

## 화면 구성

| 창 이름 | 하는 일 |
|---|---|
| Hierarchy | 현재 장면의 게임오브젝트 목록. 플레이어, 적, 카메라처럼 게임에 놓는 것 하나하나를 **게임오브젝트**라고 한다 |
| Scene | 게임오브젝트를 배치하는 화면 |
| Game | 실행했을 때 보이는 화면 |
| Inspector | 선택한 게임오브젝트의 설정값 |
| Project | 프로젝트에 들어 있는 파일 목록 |
| Console | 코드가 출력한 문구와 오류 |

Console 창이 안 보이면 메뉴에서 **Window > General > Console**을 누른다.

## 스크립트 만들기

**스크립트**는 C# 코드를 적는 파일이다. 파일 이름은 `.cs`로 끝난다.

1. Hierarchy의 빈 곳을 오른쪽 클릭하고 **Create Empty**를 누른다. 빈 게임오브젝트가 생긴다.
2. 그 게임오브젝트를 선택하고 Inspector에서 **Add Component**를 누른다.
3. 검색창에 `HelloCode`를 입력하고 **New script**를 누른 뒤 **Create and Add**를 누른다.
4. Project 창에 생긴 `HelloCode` 파일을 더블클릭한다.
5. 내용을 모두 지우고 아래 코드를 넣은 뒤 `Ctrl + S`로 저장한다.

```csharp file
using UnityEngine;

public class HelloCode : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("코드가 실행되었다");
    }
}
```

지금은 전체를 이해하지 않아도 된다. 각 줄의 뜻은 [코드 읽는 법](code-structure.html)에서 설명한다.

## 실행하기

1. Unity로 돌아와 잠시 기다린다. 저장한 코드를 Unity가 읽는 시간이다.
2. 위쪽의 ▶ 버튼을 누른다.
3. Console 창에 `코드가 실행되었다`가 나오면 성공이다.
4. ▶ 버튼을 다시 눌러 실행을 멈춘다.

## 주의할 점

- 파일 이름과 `class` 뒤의 이름을 똑같이 맞춘다. 대문자와 소문자도 구분한다.
- 실행 중에 Inspector에서 바꾼 값은 멈추면 원래대로 돌아간다. 설정은 멈춘 상태에서 바꾼다.
- Console에 빨간 오류가 있으면 실행되지 않는다. [자주 나오는 오류](errors.html)에서 찾아본다.
