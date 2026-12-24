# Unity 작업 규칙
> 폴더, 프리팹, 장면, Update를 다룰 때 지키는 기준.

## 폴더 규칙

```text
Assets
├ Scenes          장면
├ Scripts
│  ├ Player       기능별로 나눈다
│  ├ Enemy
│  ├ UI
│  └ Editor       편집기 전용 스크립트
├ Prefabs
├ Art             그림, 애니메이션
├ Audio
├ Data            데이터 에셋
└ ThirdParty      내려받은 에셋
```

- 내려받은 에셋은 따로 둔다. 갱신할 때 내 파일과 섞이지 않는다.
- 파일 이동과 이름 변경은 **Unity 안에서** 한다. 탐색기에서 옮기면 연결이 끊어질 수 있다.
- `Editor` 폴더의 스크립트는 완성된 게임에 포함되지 않는다.

## 프리팹 규칙

| 규칙 | 이유 |
|---|---|
| 두 번 이상 쓰는 게임오브젝트는 프리팹으로 만든다 | 한 번만 고치면 모두 바뀐다 |
| 공통 변경은 프리팹을 열어 고친다 | 장면에서 고치면 그 게임오브젝트만 바뀐다 |
| 조금 다른 것은 **Prefab Variant**로 만든다 | 원본의 변경이 함께 반영된다 |
| 그림은 자식 게임오브젝트로 둔다 | 충돌 크기에 영향을 주지 않고 그림만 바꿀 수 있다 |

## 함수별로 할 일

| 함수 | 할 일 | 하지 말 일 |
|---|---|---|
| `Awake` | 자기 컴포넌트 가져오기 | 다른 게임오브젝트의 값 읽기 |
| `OnEnable` | 이벤트 등록 | |
| `Start` | 다른 게임오브젝트와 연결하기, 처음 값 표시 | |
| `Update` | 입력, 시간, 단순한 이동 | `FindWithTag`, `GetComponent` 반복 |
| `FixedUpdate` | Rigidbody 이동과 힘 | 누른 순간 입력 확인 |
| `LateUpdate` | 카메라 따라가기 | |
| `OnDisable` | 이벤트 취소 | |

## 물리 규칙

- 움직이는 게임오브젝트에는 Rigidbody 2D를 붙인다.
- Rigidbody 2D가 있는 게임오브젝트는 `transform.position`으로 매번 옮기지 않는다. 벽을 뚫거나 떨린다.
- 닿을 필요가 없는 것끼리는 **Layer**를 나누고 Project Settings > Physics 2D의 표에서 끈다.

## UI 규칙

- Canvas Scaler는 **Scale With Screen Size**로 맞춘다.
- 누를 필요가 없는 그림과 글자는 **Raycast Target**을 끈다. 뒤의 버튼을 가리지 않는다.
- 자주 바뀌는 UI와 바뀌지 않는 UI는 Canvas를 나눈다.
- 휴대폰은 화면의 네 모서리를 비운다. 둥근 모서리와 카메라 구멍에 가려진다.

## 확인 목록

- [ ] 게임오브젝트와 파일 이름만 보고 역할을 알 수 있다.
- [ ] Inspector에 `None`이나 `Missing`이 없다.
- [ ] 다른 화면 비율에서도 UI가 잘리지 않는다.
